<?php

namespace App\Http\Controllers;

use App\Models\ForwardedClinicRequest;
use App\Services\OsasClinicForwardCallbackService;
use App\Services\OsasClinicForwardSyncService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\Rule;
use Throwable;

class OsasClinicForwardController
{
    public function index(
        Request $request,
        OsasClinicForwardSyncService $syncService,
        OsasClinicForwardCallbackService $callbackService,
    ): JsonResponse
    {
        $validated = $request->validate([
            'search' => ['nullable', 'string', 'max:120'],
            'campus_id' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', Rule::in(['Forwarded', 'Provided', 'Unable to Provide', 'Returned', 'Checked OK', 'Delivered'])],
            'limit' => ['nullable', 'integer', 'min:1', 'max:50'],
            'offset' => ['nullable', 'integer', 'min:0', 'max:10000000'],
            'sync' => ['nullable', 'boolean'],
        ]);

        $syncWarning = null;
        $callbackSyncWarning = null;
        if ($request->boolean('sync', true)) {
            try {
                $syncService->sync();
            } catch (Throwable $syncError) {
                Log::warning('Forwarded clinic OSAS sync was unavailable; serving the local snapshot.', [
                    'error' => $syncError->getMessage(),
                ]);
                $syncWarning = $syncError->getMessage();
            }

            $callbackStatus = $callbackService->retryOnePendingDecision();
            if ($callbackStatus !== null && $callbackStatus !== 'synced') {
                $callbackSyncWarning = 'A saved PCMS decision is waiting for OSAS confirmation. PCMS will retry automatically.';
            }
        }

        $query = ForwardedClinicRequest::query()
            ->when($validated['search'] ?? null, function ($query, string $search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('clinic_request_code', 'like', '%' . $search . '%')
                        ->orWhere('item_name', 'like', '%' . $search . '%');
                });
            })
            ->when($validated['campus_id'] ?? null, fn ($query, string $campusId) => $query->where('campus_id', $campusId));

        $this->applyStatusFilter($query, $validated['status'] ?? null);
        $total = (clone $query)->count();
        $limit = (int) ($validated['limit'] ?? 20);
        $offset = (int) ($validated['offset'] ?? 0);
        $rows = $query->orderByDesc('forwarded_at')->orderByDesc('id')->offset($offset)->limit($limit)->get();

        $campuses = ForwardedClinicRequest::query()
            ->whereNotNull('campus_id')
            ->select(['campus_id', 'campus_name'])
            ->distinct()
            ->orderBy('campus_name')
            ->get();

        return response()->json([
            'data' => $rows->map(fn (ForwardedClinicRequest $row) => $this->present($row))->values(),
            'meta' => [
                'total' => $total,
                'limit' => $limit,
                'offset' => $offset,
                'campuses' => $campuses,
                'sync_warning' => $syncWarning,
                'callback_sync_warning' => $callbackSyncWarning,
            ],
        ]);
    }

    public function provide(
        Request $request,
        string $clinicRequestCode,
        OsasClinicForwardCallbackService $callbackService,
    ): JsonResponse
    {
        return $this->recordAction($request, $clinicRequestCode, 'Provided', null, $callbackService);
    }

    public function unableToProvide(
        Request $request,
        string $clinicRequestCode,
        OsasClinicForwardCallbackService $callbackService,
    ): JsonResponse
    {
        $validated = $request->validate(['remarks' => ['required', 'string', 'max:5000']]);
        return $this->recordAction($request, $clinicRequestCode, 'Unable to Provide', $validated['remarks'], $callbackService);
    }

    private function recordAction(
        Request $request,
        string $clinicRequestCode,
        string $status,
        ?string $remarks,
        OsasClinicForwardCallbackService $callbackService,
    ): JsonResponse {
        $record = DB::transaction(function () use ($request, $clinicRequestCode, $status, $remarks): ForwardedClinicRequest {
            $record = ForwardedClinicRequest::query()->where('clinic_request_code', $clinicRequestCode)->lockForUpdate()->firstOrFail();
            if ($record->local_status !== null || $record->source_status !== 'Forwarded') {
                abort(409, 'This clinic request has already been processed or is no longer awaiting the custodian.');
            }

            $user = $request->user();
            $name = trim((string) ($user?->full_name ?? ''));
            if ($name === '') {
                $name = trim(implode(' ', array_filter([$user?->first_name, $user?->last_name])));
            }
            if ($name === '') {
                $name = (string) ($user?->email ?? 'Unknown custodian');
            }
            $record->update([
                'local_status' => $status,
                'local_action_at' => now(),
                'local_action_by' => $name,
                'local_remarks' => $remarks,
                'osas_sync_status' => 'pending',
                'osas_sync_attempted_at' => null,
                'osas_synced_at' => null,
                'osas_sync_error' => null,
            ]);
            return $record->fresh();
        });

        $syncWarning = null;
        try {
            $syncStatus = $callbackService->syncDecision($record);
            if ($syncStatus !== 'synced') {
                $syncWarning = 'The decision is saved in PCMS and is waiting for OSAS confirmation.';
            }
        } catch (Throwable $syncError) {
            $syncWarning = 'The decision is saved in PCMS, but OSAS did not confirm the update. PCMS will retry automatically.';
            Log::warning('PCMS clinic decision was saved but OSAS confirmation is pending.', [
                'clinic_request_code' => $record->clinic_request_code,
                'error' => $syncError->getMessage(),
            ]);
        }

        $record->refresh();
        return response()->json([
            'data' => $this->present($record),
            'meta' => [
                'osas_sync_status' => $record->osas_sync_status,
                'osas_sync_warning' => $syncWarning,
            ],
        ]);
    }

    private function applyStatusFilter($query, ?string $status): void
    {
        if ($status === 'Forwarded') {
            $query->whereNull('local_status')->where('source_status', 'Forwarded');
        } elseif ($status === 'Provided') {
            $query->where(function ($query): void {
                $query->where('local_status', 'Provided')
                    ->orWhere(fn ($query) => $query->whereNull('local_status')->where('source_status', 'Provided'));
            })->whereNotIn('source_status', ['Returned', 'Checked OK', 'checked_ok', 'checked-ok', 'Delivered']);
        } elseif ($status === 'Unable to Provide') {
            $query->where('local_status', 'Unable to Provide');
        } elseif ($status === 'Checked OK') {
            $query->whereIn('source_status', ['Checked OK', 'checked_ok', 'checked-ok']);
        } elseif (in_array($status, ['Returned', 'Delivered'], true)) {
            $query->where('source_status', $status);
        }
    }

    private function present(ForwardedClinicRequest $record): array
    {
        $feed = $record->feed_data ?? [];
        $status = in_array($record->source_status, ['Returned', 'Checked OK', 'checked_ok', 'checked-ok', 'Delivered'], true)
            ? $record->source_status
            : ($record->local_status ?? $record->source_status);
        $provided = $record->local_status === 'Provided';
        return [
            ...$feed,
            'id' => $record->id,
            'clinic_request_code' => $record->clinic_request_code,
            'item_name' => $record->item_name,
            'campus_id' => $record->campus_id,
            'campus_name' => $record->campus_name,
            'urgency' => $record->urgency,
            'forwarded_at' => $record->forwarded_at?->toISOString(),
            'source_status' => $record->source_status,
            'status' => $status,
            'local_status' => $record->local_status,
            'local_action_at' => $record->local_action_at?->toISOString(),
            'local_action_by' => $record->local_action_by,
            'local_remarks' => $record->local_remarks,
            'osas_sync_status' => $record->osas_sync_status,
            'osas_synced_at' => $record->osas_synced_at?->toISOString(),
            'osas_sync_error' => $record->osas_sync_error,
            'provided_at' => $provided ? $record->local_action_at?->toISOString() : ($feed['provided_at'] ?? null),
            'provided_by' => $provided ? $record->local_action_by : ($feed['provided_by'] ?? null),
            'feed_data' => $feed,
        ];
    }
}
