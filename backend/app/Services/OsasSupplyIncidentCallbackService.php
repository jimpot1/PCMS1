<?php

namespace App\Services;

use App\Models\OsasSupplyIncidentReport;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use RuntimeException;
use Throwable;

class OsasSupplyIncidentCallbackService
{
    public function syncCompletedReport(int $reportId): string
    {
        $url = trim((string) config('services.osas_supply_incidents.callback_url'));
        $token = trim((string) config('services.osas_supply_incidents.callback_token'));
        if ($url === '' || $token === '') {
            return 'not_configured';
        }

        $now = now();
        $claimed = OsasSupplyIncidentReport::query()
            ->whereKey($reportId)
            ->where('status', 'completed')
            ->where(function ($query) use ($now) {
                $query->whereIn('callback_sync_status', ['pending', 'failed', 'not_configured'])
                    ->orWhere(function ($stale) use ($now) {
                        $stale->where('callback_sync_status', 'sending')
                            ->where('callback_last_attempt_at', '<', $now->copy()->subMinutes(10));
                    });
            })
            ->update([
                'callback_sync_status' => 'sending',
                'callback_sync_attempts' => DB::raw('callback_sync_attempts + 1'),
                'callback_last_attempt_at' => $now,
                'callback_sync_error' => null,
                'updated_at' => $now,
            ]);

        if ($claimed === 0) {
            $status = OsasSupplyIncidentReport::query()->whereKey($reportId)->value('callback_sync_status');
            return (string) ($status ?: 'not_ready');
        }

        try {
            $parts = parse_url($url);
            if (
                ! is_array($parts)
                || strtolower((string) ($parts['scheme'] ?? '')) !== 'https'
                || empty($parts['host'])
                || ! empty($parts['user'])
                || ! empty($parts['pass'])
                || ! empty($parts['query'])
                || ! empty($parts['fragment'])
            ) {
                throw new RuntimeException('OSAS callback URL must be a valid HTTPS endpoint.');
            }

            $report = OsasSupplyIncidentReport::query()
                ->with(['items.supply', 'items.stockMovement'])
                ->findOrFail($reportId);

            if (! $report->callback_event_id) {
                throw new RuntimeException('OSAS callback event ID is missing.');
            }
            if ($report->items->isEmpty() || $report->items->contains(fn ($item) => $item->status === 'pending_review')) {
                throw new RuntimeException('Only fully reviewed OSAS reports can be sent.');
            }

            $payload = $this->callbackPayload($report);
            $response = Http::acceptJson()
                ->withToken($token)
                ->withHeaders(['Idempotency-Key' => $report->callback_event_id])
                ->timeout(20)
                ->retry(2, 250, null, false)
                ->post($url, $payload);

            if (! $response->successful()) {
                throw new RuntimeException('OSAS callback returned HTTP ' . $response->status() . '.');
            }

            $acknowledgement = $response->json();
            if (
                ! is_array($acknowledgement)
                || (string) ($acknowledgement['event_id'] ?? '') !== $report->callback_event_id
                || (string) ($acknowledgement['status'] ?? '') !== 'applied'
            ) {
                throw new RuntimeException('OSAS callback did not confirm that the event was applied.');
            }

            OsasSupplyIncidentReport::query()->whereKey($reportId)->update([
                'callback_sync_status' => 'sent',
                'callback_synced_at' => now(),
                'callback_sync_error' => null,
                'updated_at' => now(),
            ]);

            return 'sent';
        } catch (Throwable $exception) {
            OsasSupplyIncidentReport::query()->whereKey($reportId)->update([
                'callback_sync_status' => 'failed',
                'callback_sync_error' => mb_substr($exception->getMessage(), 0, 2000),
                'updated_at' => now(),
            ]);

            throw $exception;
        }
    }

    private function callbackPayload(OsasSupplyIncidentReport $report): array
    {
        return [
            'event_id' => $report->callback_event_id,
            'report_id' => $report->external_report_id,
            'pcms_report_id' => $report->id,
            'status' => 'completed',
            'processed_at' => $report->completed_at?->toIso8601String(),
            'items' => $report->items->map(fn ($item) => [
                'source_item_id' => $item->source_item_id,
                'source_sku' => $item->source_sku,
                'item_name' => $item->item_name,
                'incident_type' => $item->incident_type,
                'reported_quantity' => (int) $item->quantity,
                'decision' => $item->status === 'accepted' ? 'approved' : 'rejected',
                'approved_quantity' => (int) $item->approved_quantity,
                'review_notes' => $item->review_notes,
                'reviewed_at' => $item->reviewed_at?->toIso8601String(),
                'pcms_supply_id' => $item->supply_id,
                'pcms_stock_after' => $item->pcms_stock_after,
                'pcms_stock_movement_id' => $item->stock_movement_id,
            ])->values()->all(),
        ];
    }
}
