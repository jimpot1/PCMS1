<?php

namespace Tests\Feature;

use App\Http\Controllers\ReportController;
use App\Models\Asset;
use App\Models\Department;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class ReportFiltersTest extends TestCase
{
    use RefreshDatabase;

    public function test_department_and_date_filters_are_applied_to_asset_report_and_analytics(): void
    {
        $department = Department::create([
            'code' => 'D-FILTER',
            'name' => 'Filtered Department',
            'is_active' => true,
        ]);
        $otherDepartment = Department::create([
            'code' => 'D-OTHER',
            'name' => 'Other Department',
            'is_active' => true,
        ]);

        $filteredAsset = Asset::create([
            'asset_id' => 'AST-FILTERED',
            'property_number' => 'PROP-FILTERED',
            'name' => 'Filtered Asset',
            'department_id' => $department->id,
            'status' => 'available',
        ]);
        $otherAsset = Asset::create([
            'asset_id' => 'AST-OTHER',
            'property_number' => 'PROP-OTHER',
            'name' => 'Other Asset',
            'department_id' => $otherDepartment->id,
            'status' => 'assigned',
        ]);
        $olderAsset = Asset::create([
            'asset_id' => 'AST-OLD',
            'property_number' => 'PROP-OLD',
            'name' => 'Older Asset',
            'department_id' => $department->id,
            'status' => 'assigned',
        ]);
        DB::table('assets')->whereIn('id', [$filteredAsset->id, $otherAsset->id])->update([
            'created_at' => '2026-01-10 12:00:00',
        ]);
        DB::table('assets')->where('id', $olderAsset->id)->update([
            'created_at' => '2025-12-31 12:00:00',
        ]);

        $filters = [
            'department_id' => $department->id,
            'date_from' => '2026-01-01',
            'date_to' => '2026-01-31',
        ];
        $controller = new ReportController();
        $reportRequest = Request::create('/api/reports/asset-inventory-summary', 'GET', $filters);
        $report = $controller->export($reportRequest, 'asset-inventory-summary')->getData(true);

        $this->assertSame(1, $report['total_assets']);
        $this->assertSame('PROP-FILTERED', $report['assets'][0]['property_number']);

        foreach ([
            'audit-summary',
            'damage-summary',
            'anomaly-summary',
            'assignment-summary',
            'transfer-summary',
            'supplies-inventory-summary',
            'maintenance-summary',
        ] as $reportType) {
            $filteredRequest = Request::create('/api/reports/'.$reportType, 'GET', $filters);
            $this->assertSame(200, $controller->export($filteredRequest, $reportType)->getStatusCode());
        }

        $analyticsRequest = Request::create('/api/reports/analytics', 'GET', $filters);
        $analytics = $controller->analytics($analyticsRequest)->getData(true);

        $this->assertSame(1, $analytics['metrics']['total_assets']);
        $this->assertSame(1, $analytics['metrics']['available_assets']);
        $this->assertSame(1, $analytics['monthly_analytics'][0]['assets']);
    }
}
