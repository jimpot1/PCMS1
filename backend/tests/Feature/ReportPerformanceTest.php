<?php

namespace Tests\Feature;

use App\Http\Controllers\ReportController;
use App\Models\Asset;
use App\Models\PhysicalAudit;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class ReportPerformanceTest extends TestCase
{
    use RefreshDatabase;

    public function test_audit_summary_groups_scan_counts_instead_of_querying_per_audit(): void
    {
        foreach (range(1, 3) as $index) {
            $audit = PhysicalAudit::create([
                'audit_number' => "AUD-PERF-{$index}",
                'area' => "Audit area {$index}",
                'scheduled_at' => now(),
                'status' => 'scheduled',
            ]);
            $asset = Asset::create([
                'asset_id' => "AST-AUDIT-PERF-{$index}",
                'property_number' => "PROP-AUDIT-PERF-{$index}",
                'name' => "Audit asset {$index}",
            ]);

            DB::table('audit_scans')->insert([
                'audit_id' => $audit->id,
                'asset_id' => $asset->id,
                'result' => 'verified',
                'scanned_at' => now(),
            ]);
        }

        $queryCount = 0;
        DB::listen(function () use (&$queryCount): void {
            $queryCount++;
        });

        $request = Request::create('/api/reports/audit-summary', 'GET');
        $data = app(ReportController::class)->export($request, 'audit-summary')->getData(true);

        $this->assertCount(3, $data['audits']);
        $this->assertSame(3, array_sum(array_column($data['audits'], 'total_scans')));
        $this->assertSame(3, array_sum(array_column($data['audits'], 'verified')));
        $this->assertLessThanOrEqual(2, $queryCount);
    }
}
