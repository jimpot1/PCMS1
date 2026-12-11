<?php

namespace App\Services;

use App\Models\DonationHandoverReport;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use RuntimeException;
use Throwable;

class DonationHandoverTrackingService
{
    public function syncCompletedReport(int $reportId): string
    {
        $now = now();
        $claimed = DonationHandoverReport::query()
            ->whereKey($reportId)
            ->where('status', 'completed')
            ->where(function ($query) use ($now) {
                $query->whereIn('tracking_sync_status', ['pending', 'failed'])
                    ->orWhere(function ($stale) use ($now) {
                        $stale->where('tracking_sync_status', 'sending')
                            ->where('tracking_last_attempt_at', '<', $now->copy()->subMinutes(10));
                    });
            })
            ->update([
                'tracking_sync_status' => 'sending',
                'tracking_sync_attempts' => DB::raw('tracking_sync_attempts + 1'),
                'tracking_last_attempt_at' => $now,
                'tracking_sync_error' => null,
                'updated_at' => $now,
            ]);

        if ($claimed === 0) {
            $status = DonationHandoverReport::query()->whereKey($reportId)->value('tracking_sync_status');
            return $status === 'sent' ? 'sent' : (string)($status ?: 'not_ready');
        }

        try {
            $report = DonationHandoverReport::query()
                ->with(['items.asset', 'items.supply'])
                ->findOrFail($reportId);
            $payload = $this->trackingPayload($report);
            $url = trim((string)config('services.donation_tracking.supabase_url'));
            $serviceRoleKey = trim((string)config('services.donation_tracking.service_role_key'));

            if ($url === '' || $serviceRoleKey === '') {
                throw new RuntimeException('Alumni tracking Supabase URL or service-role key is not configured.');
            }

            $parts = parse_url($url);
            $host = is_array($parts) ? strtolower((string)($parts['host'] ?? '')) : '';
            if (
                !is_array($parts)
                || strtolower((string)($parts['scheme'] ?? '')) !== 'https'
                || !str_ends_with($host, '.supabase.co')
                || !empty($parts['user'])
                || !empty($parts['pass'])
                || !empty($parts['query'])
                || !empty($parts['fragment'])
                || trim((string)($parts['path'] ?? ''), '/') !== ''
            ) {
                throw new RuntimeException('Alumni tracking Supabase URL must be a valid HTTPS project URL.');
            }

            $response = Http::acceptJson()
                ->withHeaders([
                    'apikey' => $serviceRoleKey,
                    'Authorization' => 'Bearer ' . $serviceRoleKey,
                    'Prefer' => 'resolution=merge-duplicates,return=representation',
                ])
                ->timeout(20)
                ->retry(2, 250, function ($exception) {
                    return ! (
                        $exception instanceof \Illuminate\Http\Client\RequestException
                        && $exception->response->clientError()
                    );
                }, false)
                ->post(rtrim($url, '/') . '/rest/v1/pcms_handover_tracking?on_conflict=report_reference', [$payload]);

            if (!$response->successful()) {
                $errorPayload = $response->json();
                $errorDetails = [];
                if (is_array($errorPayload)) {
                    if (!empty($errorPayload['code'])) {
                        $errorDetails[] = 'code ' . $errorPayload['code'];
                    }
                    if (!empty($errorPayload['message'])) {
                        $errorDetails[] = mb_substr((string)$errorPayload['message'], 0, 500);
                    }
                }

                $detail = $errorDetails === [] ? '' : ' (' . implode(': ', $errorDetails) . ')';
                throw new RuntimeException('Alumni tracking Supabase returned HTTP ' . $response->status() . $detail . '.');
            }

            $rows = $response->json();
            if (!is_array($rows) || (string)($rows[0]['report_reference'] ?? '') !== $report->report_reference) {
                throw new RuntimeException('Alumni tracking Supabase did not confirm the report update.');
            }

            DonationHandoverReport::query()->whereKey($reportId)->update([
                'tracking_sync_status' => 'sent',
                'tracking_synced_at' => now(),
                'tracking_sync_error' => null,
                'updated_at' => now(),
            ]);

            return 'sent';
        } catch (Throwable $exception) {
            DonationHandoverReport::query()->whereKey($reportId)->update([
                'tracking_sync_status' => 'failed',
                'tracking_sync_error' => mb_substr($exception->getMessage(), 0, 2000),
                'updated_at' => now(),
            ]);

            throw $exception;
        }
    }

    private function trackingPayload(DonationHandoverReport $report): array
    {
        $items = $report->items;
        if ($items->isEmpty() || $items->contains(fn ($item) => !in_array($item->status, ['accepted', 'rejected'], true))) {
            throw new RuntimeException('Only fully reviewed donation reports can be sent to Alumni tracking.');
        }

        $rejectedCount = $items->where('status', 'rejected')->count();
        $status = $rejectedCount > 0 ? 'failed' : 'received';
        $messages = $items->map(function ($item) {
            if ($item->status === 'rejected') {
                return "Rejected {$item->item_name} (qty {$item->quantity}): " . ($item->review_notes ?: 'No reason provided.');
            }

            $inventoryRecord = $item->asset ?? $item->supply;
            $inventoryReference = $item->asset?->property_number ?? $item->supply?->sku;
            $inventoryType = $item->donation_type === 'asset' ? 'asset' : 'supply';
            $message = "Approved {$item->item_name} (qty {$item->quantity}) as {$inventoryType}";

            if ($inventoryReference) {
                $message .= " {$inventoryReference}";
            } elseif ($inventoryRecord) {
                $message .= " #{$inventoryRecord->getKey()}";
            }

            if ($item->review_notes) {
                $message .= '. ' . $item->review_notes;
            }

            return $message . '.';
        });

        return [
            'donation_id' => $items->count() === 1
                ? (string)$items->first()->source_item_reference
                : (string)$report->external_campaign_id,
            'report_reference' => $report->report_reference,
            'status' => $status,
            'received_at' => now()->toIso8601String(),
            'pcms_message' => mb_substr($messages->implode(' '), 0, 5000),
        ];
    }
}
