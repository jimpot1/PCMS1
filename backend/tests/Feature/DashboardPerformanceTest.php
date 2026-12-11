<?php

namespace Tests\Feature;

use App\Http\Controllers\DashboardController;
use App\Models\Asset;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class DashboardPerformanceTest extends TestCase
{
    use RefreshDatabase;

    public function test_dashboard_preserves_metrics_with_a_bounded_query_count(): void
    {
        Asset::create([
            'asset_id' => 'AST-DASH-AVAILABLE',
            'property_number' => 'PROP-DASH-AVAILABLE',
            'name' => 'Available asset',
            'status' => 'available',
            'condition' => 'good',
        ]);
        Asset::create([
            'asset_id' => 'AST-DASH-MAINTENANCE',
            'property_number' => 'PROP-DASH-MAINTENANCE',
            'name' => 'Damaged asset',
            'status' => 'maintenance',
            'condition' => 'damaged',
        ]);

        $queryCount = 0;
        DB::listen(function () use (&$queryCount): void {
            $queryCount++;
        });

        $request = Request::create('/api/dashboard', 'GET');
        $request->setUserResolver(fn () => (object) ['role' => 'System Administrator']);
        $data = app(DashboardController::class)($request)->getData(true);

        $this->assertSame(2, $data['metrics']['total_assets']);
        $this->assertSame(2, $data['metrics']['total_assets_this_month']);
        $this->assertSame(1, $data['metrics']['available_assets']);
        $this->assertSame(1, $data['metrics']['damaged_assets']);
        $this->assertSame(1, $data['metrics']['under_maintenance']);
        $this->assertSame(2, $data['monthly_analytics'][5]['assets']);
        $this->assertLessThanOrEqual(10, $queryCount);
    }
}
