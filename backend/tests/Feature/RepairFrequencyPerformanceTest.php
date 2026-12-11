<?php

namespace Tests\Feature;

use App\Models\Asset;
use App\Models\MaintenanceRecord;
use App\Services\RepairFrequencyService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class RepairFrequencyPerformanceTest extends TestCase
{
    use RefreshDatabase;

    public function test_due_soon_predictions_load_repair_history_and_assets_in_batches(): void
    {
        foreach (range(1, 3) as $index) {
            $asset = Asset::create([
                'asset_id' => "AST-PREDICTION-{$index}",
                'property_number' => "PROP-PREDICTION-{$index}",
                'name' => "Prediction asset {$index}",
            ]);

            foreach ([60, 30] as $daysAgo) {
                MaintenanceRecord::create([
                    'asset_id' => $asset->id,
                    'type' => 'repair',
                    'priority' => 'medium',
                    'status' => 'completed',
                    'completed_at' => now()->subDays($daysAgo),
                ]);
            }
        }

        $queryCount = 0;
        DB::listen(function () use (&$queryCount): void {
            $queryCount++;
        });

        $predictions = RepairFrequencyService::dueSoon(7);

        $this->assertCount(3, $predictions);
        $this->assertSame(30, $predictions[0]['avg_interval_days']);
        $this->assertSame(2, $predictions[0]['sample_size']);
        $this->assertNotNull($predictions[0]['asset']);
        $this->assertLessThanOrEqual(2, $queryCount);
    }
}
