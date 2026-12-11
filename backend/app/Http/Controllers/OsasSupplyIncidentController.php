<?php

namespace App\Http\Controllers;

use App\Models\OsasSupplyIncidentItem;
use App\Models\OsasSupplyIncidentReport;
use App\Models\StockMovement;
use App\Models\Supply;
use App\Models\User;
use App\Services\LowStockRequisitionService;
use App\Services\OsasSupplyIncidentCallbackService;
use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Throwable;

class OsasSupplyIncidentController
{
    private const REVIEW_ROLES = ['System Administrator', 'PPMO Staff', 'Property Custodian', 'OIC'];

    public function receive(Request $request): JsonResponse
    {
        if ($response = $this->integrationAuthResponse($request)) {
            return $response;
        }

        $validated = $request->validate([
            'report_id' => ['required', 'string', 'max:100'],
            'reported_at' => ['nullable', 'date'],
            'reported_by_reference' => ['nullable', 'string', 'max:100'],
            'location' => ['nullable', 'string', 'max:180'],
            'items' => ['required', 'array', 'min:1', 'max:100'],
            'items.*.source_item_id' => ['required', 'string', 'max:100', 'distinct'],
            'items.*.sku' => ['nullable', 'string', 'max:80'],
            'items.*.item_name' => ['required', 'string', 'max:180'],
            'items.*.quantity' => ['required', 'integer', 'min:1'],
            'items.*.unit' => ['required', 'string', 'max:40'],
            'items.*.incident_type' => ['required', Rule::in(['lost', 'damaged', 'unserviceable'])],
            'items.*.incident_date' => ['nullable', 'date'],
            'items.*.description' => ['nullable', 'string', 'max:5000'],
        ]);

        $payloadHash = hash('sha256', $this->canonicalJson($validated));
        $existing = OsasSupplyIncidentReport::query()
            ->where('external_report_id', $validated['report_id'])
            ->first();

        if ($existing) {
            return $this->replayResponse($existing, $payloadHash);
        }

        try {
            $report = DB::transaction(function () use ($validated, $payloadHash): OsasSupplyIncidentReport {
                $report = OsasSupplyIncidentReport::query()->create([
                    'external_report_id' => $validated['report_id'],
                    'reported_at' => $validated['reported_at'] ?? null,
                    'reported_by_reference' => $validated['reported_by_reference'] ?? null,
                    'location' => $validated['location'] ?? null,
                    'payload_hash' => $payloadHash,
                    'status' => 'pending_review',
                    'callback_sync_status' => 'not_configured',
                ]);

                foreach ($validated['items'] as $item) {
                    $report->items()->create([
                        'source_item_id' => $item['source_item_id'],
                        'source_sku' => $item['sku'] ?? null,
                        'item_name' => $item['item_name'],
                        'quantity' => $item['quantity'],
                        'unit' => $item['unit'],
                        'incident_type' => $item['incident_type'],
                        'incident_date' => $item['incident_date'] ?? null,
                        'description' => $item['description'] ?? null,
                        'status' => 'pending_review',
                    ]);
                }

                $now = now();
                $recipients = User::query()
                    ->where('status', 'active')
                    ->whereIn('role', self::REVIEW_ROLES)
                    ->get(['id', 'role']);
                foreach ($recipients as $recipient) {
                    DB::table('transfer_notifications')->insert([
                        'transfer_id' => null,
                        'recipient_id' => $recipient->id,
                        'recipient_role' => $recipient->role,
                        'type' => 'osas_supply_incident_pending',
                        'title' => 'OSAS supply incident awaiting review',
                        'message' => "OSAS report {$report->external_report_id} has supplies awaiting review.",
                        'navigation_target' => '/ppmo/osas-incidents?report=' . rawurlencode($report->external_report_id),
                        'created_at' => $now,
                        'updated_at' => $now,
                    ]);
                }

                return $report;
            });
        } catch (QueryException $exception) {
            $existing = OsasSupplyIncidentReport::query()
                ->where('external_report_id', $validated['report_id'])
                ->first();

            if (! $existing) {
                throw $exception;
            }

            return $this->replayResponse($existing, $payloadHash);
        }

        return response()->json([
            'report_reference' => $report->external_report_id,
            'status' => $report->status,
            'message' => 'OSAS supply incident received and is awaiting PCMS review.',
        ], 202);
    }

    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['nullable', Rule::in(['pending_review', 'completed'])],
            'per_page' => ['nullable', 'integer', 'min:1', 'max:100'],
        ]);

        $reports = OsasSupplyIncidentReport::query()
            ->with([
                'items.supply:id,sku,name,stock,unit,department_id',
                'items.stockMovement:id,movement_type,quantity,write_off_category',
            ])
            ->when($validated['status'] ?? null, fn ($query, $status) => $query->where('status', $status))
            ->orderByDesc('created_at')
            ->paginate($validated['per_page'] ?? 50);

        return response()->json($reports);
    }

    public function referenceData(): JsonResponse
    {
        $supplies = Supply::query()
            ->with('department:id,name')
            ->orderBy('name')
            ->get(['id', 'sku', 'name', 'unit', 'stock', 'department_id']);

        return response()->json(['supplies' => $supplies]);
    }

    public function approve(Request $request, OsasSupplyIncidentItem $item): JsonResponse
    {
        $this->authorizeReviewer($request);
        $validated = $request->validate([
            'supply_id' => ['required', 'integer', 'exists:supplies,id'],
            'approved_quantity' => ['required', 'integer', 'min:1'],
            'review_notes' => ['nullable', 'string', 'max:5000'],
        ]);

        $report = DB::transaction(function () use ($request, $item, $validated): OsasSupplyIncidentReport {
            $lockedItem = OsasSupplyIncidentItem::query()->lockForUpdate()->findOrFail($item->id);
            $report = OsasSupplyIncidentReport::query()->lockForUpdate()->findOrFail($lockedItem->report_id);

            if ($lockedItem->status !== 'pending_review' || $report->status !== 'pending_review') {
                throw new HttpException(409, 'This OSAS incident item has already been processed.');
            }
            if ((int) $validated['approved_quantity'] > (int) $lockedItem->quantity) {
                throw new HttpException(422, 'Approved quantity cannot exceed the reported quantity.');
            }

            $supply = Supply::query()->lockForUpdate()->findOrFail($validated['supply_id']);
            if ((int) $supply->stock < (int) $validated['approved_quantity']) {
                throw new HttpException(422, "Insufficient PCMS stock. Only {$supply->stock} unit(s) are available.");
            }

            $approvedQuantity = (int) $validated['approved_quantity'];
            $stockAfter = (int) $supply->stock - $approvedQuantity;
            $movementCategory = $lockedItem->incident_type === 'unserviceable'
                ? 'unusable'
                : $lockedItem->incident_type;
            $movement = StockMovement::query()->create([
                'supply_id' => $supply->id,
                'movement_type' => 'write_off',
                'quantity' => $approvedQuantity,
                'department_id' => $supply->department_id,
                'requested_by' => null,
                'issued_by' => $request->user()?->id,
                'write_off_category' => $movementCategory,
                'notes' => $this->movementNotes($report, $lockedItem, $validated['review_notes'] ?? null),
            ]);

            $supply->update(['stock' => $stockAfter]);
            $lockedItem->update([
                'supply_id' => $supply->id,
                'status' => 'accepted',
                'approved_quantity' => $approvedQuantity,
                'pcms_stock_after' => $stockAfter,
                'review_notes' => $validated['review_notes'] ?? null,
                'reviewed_by' => $request->user()?->id,
                'reviewed_at' => now(),
                'stock_movement_id' => $movement->id,
            ]);

            $this->syncLowStockState($supply);
            app(LowStockRequisitionService::class)->sync($supply);
            $this->logDecision('osas_supply_incident_approved', $report, $lockedItem, $request);

            return $this->completeReportIfReady($report);
        });

        return $this->reviewResponse($report);
    }

    public function reject(Request $request, OsasSupplyIncidentItem $item): JsonResponse
    {
        $this->authorizeReviewer($request);
        $validated = $request->validate([
            'review_notes' => ['required', 'string', 'max:5000'],
        ]);

        $report = DB::transaction(function () use ($request, $item, $validated): OsasSupplyIncidentReport {
            $lockedItem = OsasSupplyIncidentItem::query()->lockForUpdate()->findOrFail($item->id);
            $report = OsasSupplyIncidentReport::query()->lockForUpdate()->findOrFail($lockedItem->report_id);

            if ($lockedItem->status !== 'pending_review' || $report->status !== 'pending_review') {
                throw new HttpException(409, 'This OSAS incident item has already been processed.');
            }

            $lockedItem->update([
                'status' => 'rejected',
                'approved_quantity' => 0,
                'review_notes' => $validated['review_notes'],
                'reviewed_by' => $request->user()?->id,
                'reviewed_at' => now(),
            ]);
            $this->logDecision('osas_supply_incident_rejected', $report, $lockedItem, $request);

            return $this->completeReportIfReady($report);
        });

        return $this->reviewResponse($report);
    }

    private function integrationAuthResponse(Request $request): ?JsonResponse
    {
        $expected = (string) config('services.osas_supply_incidents.intake_token');
        if ($expected === '') {
            return response()->json(['message' => 'OSAS supply incident intake is not configured.'], 503);
        }

        $provided = (string) $request->bearerToken();
        if ($provided === '' || ! hash_equals($expected, $provided)) {
            return response()->json(['message' => 'Invalid OSAS integration credentials.'], 401);
        }

        return null;
    }

    private function authorizeReviewer(Request $request): void
    {
        if (! in_array($request->user()?->role, self::REVIEW_ROLES, true)) {
            abort(403, 'You are not authorized to review OSAS supply incidents.');
        }
    }

    private function replayResponse(OsasSupplyIncidentReport $report, string $payloadHash): JsonResponse
    {
        if (! hash_equals($report->payload_hash, $payloadHash)) {
            return response()->json([
                'message' => 'This OSAS report ID was already used with different content.',
            ], 409);
        }

        return response()->json([
            'report_reference' => $report->external_report_id,
            'status' => $report->status,
            'message' => 'This OSAS report was already received.',
        ]);
    }

    private function canonicalJson(array $payload): string
    {
        $sort = function (array $value) use (&$sort): array {
            foreach ($value as $key => $item) {
                if (is_array($item)) {
                    $value[$key] = $sort($item);
                }
            }
            ksort($value);

            return $value;
        };

        return json_encode($sort($payload), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    }

    private function completeReportIfReady(OsasSupplyIncidentReport $report): OsasSupplyIncidentReport
    {
        $hasPendingItems = OsasSupplyIncidentItem::query()
            ->where('report_id', $report->id)
            ->where('status', 'pending_review')
            ->exists();

        if (! $hasPendingItems) {
            $callbackConfigured = trim((string) config('services.osas_supply_incidents.callback_url')) !== ''
                && trim((string) config('services.osas_supply_incidents.callback_token')) !== '';

            $report->update([
                'status' => 'completed',
                'completed_at' => now(),
                'callback_event_id' => (string) Str::uuid(),
                'callback_sync_status' => $callbackConfigured ? 'pending' : 'not_configured',
            ]);
        }

        return $report->fresh(['items.supply', 'items.stockMovement']);
    }

    private function reviewResponse(OsasSupplyIncidentReport $report): JsonResponse
    {
        $callbackStatus = 'pending_review';
        if ($report->status === 'completed') {
            try {
                $callbackStatus = app(OsasSupplyIncidentCallbackService::class)
                    ->syncCompletedReport((int) $report->id);
            } catch (Throwable $exception) {
                Log::error('OSAS supply incident result could not be delivered.', [
                    'report_id' => $report->external_report_id,
                    'error' => $exception->getMessage(),
                ]);
                $callbackStatus = 'failed';
            }
            $report->refresh();
        }

        return response()->json([
            'data' => $report->load(['items.supply', 'items.stockMovement']),
            'callback_sync_status' => $callbackStatus,
        ]);
    }

    private function movementNotes(
        OsasSupplyIncidentReport $report,
        OsasSupplyIncidentItem $item,
        ?string $reviewNotes,
    ): string {
        $notes = "OSAS incident {$report->external_report_id}; source item {$item->source_item_id}; {$item->incident_type}.";
        if ($reviewNotes) {
            $notes .= ' ' . $reviewNotes;
        }

        return mb_substr($notes, 0, 5000);
    }

    private function syncLowStockState(Supply $supply): void
    {
        $openAlert = DB::table('anomaly_alerts')
            ->where('source_type', 'low_stock')
            ->where('source_id', (string) $supply->id)
            ->where('status', 'open');

        if ((int) $supply->stock <= (int) $supply->minimum_stock) {
            if (! (clone $openAlert)->exists()) {
                DB::table('anomaly_alerts')->insert([
                    'source_type' => 'low_stock',
                    'source_id' => (string) $supply->id,
                    'risk_score' => 8.5,
                    'priority' => 'high',
                    'reason' => "{$supply->name} is below minimum stock ({$supply->stock}/{$supply->minimum_stock})",
                    'recommended_action' => 'Reorder supply immediately',
                    'status' => 'open',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            return;
        }

        $openAlert->update([
            'status' => 'resolved',
            'recommended_action' => 'Stock level is back above the configured minimum.',
            'updated_at' => now(),
        ]);
    }

    private function logDecision(
        string $action,
        OsasSupplyIncidentReport $report,
        OsasSupplyIncidentItem $item,
        Request $request,
    ): void {
        DB::table('activity_logs')->insert([
            'action' => $action,
            'payload' => json_encode([
                'action' => $action,
                'external_report_id' => $report->external_report_id,
                'source_item_id' => $item->source_item_id,
                'pcms_supply_id' => $item->supply_id,
                'approved_quantity' => $item->approved_quantity,
                'user' => $request->user()?->email ?? 'system',
                'ip' => $request->ip(),
            ]),
            'status' => 'active',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }
}
