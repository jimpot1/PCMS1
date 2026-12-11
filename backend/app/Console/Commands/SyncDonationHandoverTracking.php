<?php

namespace App\Console\Commands;

use App\Models\DonationHandoverReport;
use App\Services\DonationHandoverTrackingService;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;
use Throwable;

class SyncDonationHandoverTracking extends Command
{
    protected $signature = 'donations:sync-handover-tracking';

    protected $description = 'Retry completed donation report status updates to Alumni Supabase.';

    public function handle(DonationHandoverTrackingService $tracking): int
    {
        $reports = DonationHandoverReport::query()
            ->where('status', 'completed')
            ->where(function ($query) {
                $query->whereIn('tracking_sync_status', ['pending', 'failed'])
                    ->orWhere(function ($stale) {
                        $stale->where('tracking_sync_status', 'sending')
                            ->where('tracking_last_attempt_at', '<', now()->subMinutes(10));
                    });
            })
            ->orderBy('updated_at')
            ->limit(100)
            ->get(['id', 'report_reference']);

        $failed = 0;
        foreach ($reports as $report) {
            try {
                $status = $tracking->syncCompletedReport((int)$report->id);
                if ($status === 'sent') {
                    $this->info("Updated Alumni tracking for {$report->report_reference}.");
                }
            } catch (Throwable $exception) {
                $failed++;
                Log::error('Donation handover tracking retry failed.', [
                    'report_reference' => $report->report_reference,
                    'error' => $exception->getMessage(),
                ]);
                $this->error("Could not update Alumni tracking for {$report->report_reference}.");
            }
        }

        return $failed > 0 ? self::FAILURE : self::SUCCESS;
    }
}
