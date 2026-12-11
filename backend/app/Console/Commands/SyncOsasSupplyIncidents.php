<?php

namespace App\Console\Commands;

use App\Models\OsasSupplyIncidentReport;
use App\Services\OsasSupplyIncidentCallbackService;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;
use Throwable;

class SyncOsasSupplyIncidents extends Command
{
    protected $signature = 'osas:sync-supply-incidents';

    protected $description = 'Retry completed OSAS supply incident decisions to OSAS.';

    public function handle(OsasSupplyIncidentCallbackService $callback): int
    {
        $reports = OsasSupplyIncidentReport::query()
            ->where('status', 'completed')
            ->where(function ($query) {
                $query->whereIn('callback_sync_status', ['not_configured', 'pending', 'failed'])
                    ->orWhere(function ($stale) {
                        $stale->where('callback_sync_status', 'sending')
                            ->where('callback_last_attempt_at', '<', now()->subMinutes(10));
                    });
            })
            ->orderBy('updated_at')
            ->limit(100)
            ->get(['id', 'external_report_id']);

        $failed = 0;
        foreach ($reports as $report) {
            try {
                $status = $callback->syncCompletedReport((int) $report->id);
                if ($status === 'sent') {
                    $this->info("Updated OSAS for report {$report->external_report_id}.");
                }
            } catch (Throwable $exception) {
                $failed++;
                Log::error('OSAS supply incident retry failed.', [
                    'report_id' => $report->external_report_id,
                    'error' => $exception->getMessage(),
                ]);
                $this->error("Could not update OSAS for report {$report->external_report_id}.");
            }
        }

        return $failed > 0 ? self::FAILURE : self::SUCCESS;
    }
}
