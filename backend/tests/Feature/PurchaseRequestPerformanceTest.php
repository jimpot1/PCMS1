<?php

namespace Tests\Feature;

use App\Http\Controllers\PurchaseRequestController;
use App\Models\Department;
use App\Models\PurchaseRequest;
use App\Models\StockMovement;
use App\Models\Supply;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Tests\TestCase;

class PurchaseRequestPerformanceTest extends TestCase
{
    use RefreshDatabase;

    public function test_purchase_request_index_batches_workflow_users_and_timeline_performers(): void
    {
        $performer = User::create([
            'id' => (string) Str::uuid(),
            'first_name' => 'Review',
            'last_name' => 'Officer',
            'full_name' => 'Review Officer',
            'email' => 'review-officer@example.com',
            'password_hash' => 'hashed-password',
            'role' => 'System Administrator',
            'status' => 'active',
        ]);

        foreach (range(1, 5) as $index) {
            PurchaseRequest::create([
                'request_number' => "REQ-PERF-{$index}",
                'department_name' => 'Operations',
                'current_stage' => 'department_head',
                'status' => 'pending',
                'request_type' => 'purchase_order',
                'workflow_destination' => 'purchase_workflow',
                'line_items' => [],
                'timeline' => [[
                    'stage' => 'Department Head',
                    'performed_by' => $performer->id,
                    'status' => 'approved',
                ]],
            ]);
        }

        $queryCount = 0;
        DB::listen(function () use (&$queryCount): void {
            $queryCount++;
        });

        $request = Request::create('/api/purchase-requests?per_page=5', 'GET');
        $request->setUserResolver(fn () => (object) ['id' => $performer->id, 'role' => 'System Administrator']);
        $data = app(PurchaseRequestController::class)->index($request)->getData(true);

        $this->assertCount(5, $data['data']);
        $this->assertSame('Review Officer', $data['data'][0]['timeline'][0]['performed_by_name']);
        $this->assertLessThanOrEqual(10, $queryCount);
    }

    public function test_supply_queue_batches_release_movements_and_honors_the_requested_limit(): void
    {
        $department = Department::create([
            'code' => 'SUPPLY-PERF',
            'name' => 'Supply Performance',
            'is_active' => true,
        ]);
        $supply = Supply::create([
            'sku' => 'SUP-PERF-001',
            'name' => 'Performance Test Supply',
            'unit' => 'pieces',
            'stock' => 100,
            'minimum_stock' => 5,
            'unit_price' => 1,
            'department_id' => $department->id,
        ]);

        foreach (range(1, 5) as $index) {
            $requestNumber = "REQ-SUP-PERF-{$index}";
            PurchaseRequest::create([
                'request_number' => $requestNumber,
                'department_id' => $department->id,
                'department_name' => $department->name,
                'current_stage' => 'ppmo_staff',
                'status' => 'partially_released',
                'request_type' => 'request',
                'workflow_destination' => 'supplies_inventory_release',
                'line_items' => [[
                    'source_type' => 'supply',
                    'source_id' => $supply->id,
                    'qty' => 5,
                    'approved_qty' => 5,
                    'released_qty' => 0,
                ]],
                'timeline' => [],
            ]);
            StockMovement::create([
                'supply_id' => $supply->id,
                'movement_type' => 'out',
                'quantity' => 2,
                'department_id' => $department->id,
                'notes' => "Released through {$requestNumber}.",
            ]);
        }

        $queryCount = 0;
        DB::listen(function () use (&$queryCount): void {
            $queryCount++;
        });

        $request = Request::create('/api/purchase-requests/supply-queue?per_page=2', 'GET');
        $data = app(PurchaseRequestController::class)->supplyQueue($request)->getData(true);

        $this->assertCount(2, $data['data']);
        $this->assertSame(2, $data['data'][0]['line_items'][0]['released_qty']);
        $this->assertLessThanOrEqual(5, $queryCount);
    }
}
