<?php

namespace Tests\Feature;

use App\Models\Department;
use App\Models\OsasSupplyIncidentItem;
use App\Models\OsasSupplyIncidentReport;
use App\Models\Supply;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request as ClientRequest;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Tests\TestCase;

class OsasSupplyIncidentTest extends TestCase
{
    use RefreshDatabase;

    public function test_intake_is_authenticated_idempotent_and_does_not_change_stock(): void
    {
        config(['services.osas_supply_incidents.intake_token' => null]);
        $this->postJson('/api/integrations/osas/supply-incidents', $this->payload())
            ->assertStatus(503);

        config(['services.osas_supply_incidents.intake_token' => 'test-osas-integration-token']);
        $reviewer = $this->reviewer();
        $this->withToken('test-osas-integration-token')
            ->postJson('/api/integrations/osas/supply-incidents', $this->payload())
            ->assertAccepted()
            ->assertJsonPath('status', 'pending_review');

        $this->assertDatabaseCount('osas_supply_incident_reports', 1);
        $this->assertDatabaseCount('osas_supply_incident_items', 1);
        $this->assertDatabaseCount('stock_movements', 0);
        $this->assertDatabaseCount('transfer_notifications', 1);
        $this->actingAs($reviewer, 'web')
            ->getJson('/api/notifications')
            ->assertOk()
            ->assertJsonFragment([
                'source' => 'transfer',
                'type' => 'osas_supply_incident_pending',
                'url' => '/ppmo/osas-incidents?report=OSAS-INC-1',
            ]);

        $this->withToken('test-osas-integration-token')
            ->postJson('/api/integrations/osas/supply-incidents', $this->payload())
            ->assertOk();

        $changedPayload = $this->payload();
        $changedPayload['items'][0]['quantity'] = 3;
        $this->withToken('test-osas-integration-token')
            ->postJson('/api/integrations/osas/supply-incidents', $changedPayload)
            ->assertStatus(409);

        $this->withToken('wrong-token')
            ->postJson('/api/integrations/osas/supply-incidents', $this->payload('OSAS-INC-2'))
            ->assertUnauthorized();
    }

    public function test_approval_writes_off_only_approved_quantity_and_delivers_callback(): void
    {
        config([
            'services.osas_supply_incidents.intake_token' => 'test-osas-integration-token',
            'services.osas_supply_incidents.callback_url' => 'https://osas.example.test/api/pcms-results',
            'services.osas_supply_incidents.callback_token' => 'test-osas-callback-token',
        ]);
        Http::fake(function (ClientRequest $request) {
            return Http::response([
                'event_id' => $request->data()['event_id'],
                'status' => 'applied',
            ], 200);
        });

        $department = Department::create([
            'code' => 'OSAS-TEST',
            'name' => 'OSAS First Aid',
            'is_active' => true,
        ]);
        $supply = Supply::create([
            'sku' => 'OSAS-GAUZE-1',
            'name' => 'Sterile gauze',
            'unit' => 'packs',
            'category' => 'First aid',
            'stock' => 10,
            'minimum_stock' => 1,
            'unit_price' => 0,
            'department_id' => $department->id,
        ]);

        $payload = $this->payload();
        $payload['items'][0]['incident_type'] = 'unserviceable';
        $this->withToken('test-osas-integration-token')
            ->postJson('/api/integrations/osas/supply-incidents', $payload)
            ->assertAccepted();
        $item = OsasSupplyIncidentItem::query()->firstOrFail();
        $reviewer = $this->reviewer();

        $this->actingAs($reviewer, 'web')
            ->patchJson("/api/osas/supply-incidents/items/{$item->id}/approve", [
                'supply_id' => $supply->id,
                'approved_quantity' => 1,
                'review_notes' => 'One pack confirmed damaged.',
            ])
            ->assertOk()
            ->assertJsonPath('data.status', 'completed')
            ->assertJsonPath('callback_sync_status', 'sent');

        $this->patchJson("/api/osas/supply-incidents/items/{$item->id}/approve", [
            'supply_id' => $supply->id,
            'approved_quantity' => 1,
        ])->assertStatus(409);

        $this->assertDatabaseHas('supplies', ['id' => $supply->id, 'stock' => 9]);
        $this->assertDatabaseHas('stock_movements', [
            'supply_id' => $supply->id,
            'movement_type' => 'write_off',
            'quantity' => 1,
            'write_off_category' => 'unusable',
        ]);
        $this->assertDatabaseHas('osas_supply_incident_items', [
            'id' => $item->id,
            'status' => 'accepted',
            'approved_quantity' => 1,
            'pcms_stock_after' => 9,
        ]);
        $this->assertDatabaseHas('osas_supply_incident_reports', [
            'external_report_id' => 'OSAS-INC-1',
            'callback_sync_status' => 'sent',
        ]);
        Http::assertSent(function (ClientRequest $request) {
            $item = $request->data()['items'][0] ?? [];
            return $request->url() === 'https://osas.example.test/api/pcms-results'
                && ($item['source_item_id'] ?? '') === 'OSAS-FA-210'
                && ($item['incident_type'] ?? '') === 'unserviceable'
                && ($item['decision'] ?? '') === 'approved'
                && ($item['approved_quantity'] ?? null) === 1;
        });
    }

    public function test_failed_callback_retries_without_deducting_pcms_stock_again(): void
    {
        config([
            'services.osas_supply_incidents.intake_token' => 'test-osas-integration-token',
            'services.osas_supply_incidents.callback_url' => 'https://osas.example.test/api/pcms-results',
            'services.osas_supply_incidents.callback_token' => 'test-osas-callback-token',
        ]);
        Http::fake(['https://osas.example.test/*' => Http::response(['error' => 'unavailable'], 503)]);

        $department = Department::create([
            'code' => 'OSAS-RETRY',
            'name' => 'OSAS Retry Test',
            'is_active' => true,
        ]);
        $supply = Supply::create([
            'sku' => 'OSAS-RETRY-1',
            'name' => 'First aid tape',
            'unit' => 'rolls',
            'stock' => 8,
            'minimum_stock' => 1,
            'unit_price' => 0,
            'department_id' => $department->id,
        ]);
        $this->withToken('test-osas-integration-token')
            ->postJson('/api/integrations/osas/supply-incidents', $this->payload())
            ->assertAccepted();
        $item = OsasSupplyIncidentItem::query()->firstOrFail();

        $this->actingAs($this->reviewer(), 'web')
            ->patchJson("/api/osas/supply-incidents/items/{$item->id}/approve", [
                'supply_id' => $supply->id,
                'approved_quantity' => 2,
            ])
            ->assertOk()
            ->assertJsonPath('callback_sync_status', 'failed');

        $eventId = OsasSupplyIncidentReport::query()->firstOrFail()->callback_event_id;
        $this->assertDatabaseHas('supplies', ['id' => $supply->id, 'stock' => 6]);
        $this->assertDatabaseCount('stock_movements', 1);

        Http::swap(new \Illuminate\Http\Client\Factory());
        Http::fake(function (ClientRequest $request) {
            return Http::response([
                'event_id' => $request->data()['event_id'],
                'status' => 'applied',
            ], 200);
        });
        Artisan::call('osas:sync-supply-incidents');

        $this->assertDatabaseHas('osas_supply_incident_reports', [
            'external_report_id' => 'OSAS-INC-1',
            'callback_event_id' => $eventId,
            'callback_sync_status' => 'sent',
        ]);
        $this->assertDatabaseHas('supplies', ['id' => $supply->id, 'stock' => 6]);
        $this->assertDatabaseCount('stock_movements', 1);
    }

    public function test_rejection_does_not_change_pcms_stock_and_requires_a_reason(): void
    {
        config(['services.osas_supply_incidents.intake_token' => 'test-osas-integration-token']);
        $department = Department::create([
            'code' => 'OSAS-REJECT',
            'name' => 'OSAS Rejection Test',
            'is_active' => true,
        ]);
        $supply = Supply::create([
            'sku' => 'OSAS-REJECT-1',
            'name' => 'Bandage roll',
            'unit' => 'rolls',
            'stock' => 5,
            'minimum_stock' => 1,
            'unit_price' => 0,
            'department_id' => $department->id,
        ]);
        $this->withToken('test-osas-integration-token')
            ->postJson('/api/integrations/osas/supply-incidents', $this->payload())
            ->assertAccepted();
        $item = OsasSupplyIncidentItem::query()->firstOrFail();

        $this->actingAs($this->reviewer(), 'web')
            ->patchJson("/api/osas/supply-incidents/items/{$item->id}/reject", [])
            ->assertUnprocessable();

        $this->actingAs($this->reviewer(), 'web')
            ->patchJson("/api/osas/supply-incidents/items/{$item->id}/reject", [
                'review_notes' => 'The item could not be verified.',
            ])
            ->assertOk()
            ->assertJsonPath('data.status', 'completed')
            ->assertJsonPath('callback_sync_status', 'not_configured');

        $this->assertDatabaseHas('supplies', ['id' => $supply->id, 'stock' => 5]);
        $this->assertDatabaseCount('stock_movements', 0);
        $this->assertDatabaseHas('osas_supply_incident_items', [
            'id' => $item->id,
            'status' => 'rejected',
            'approved_quantity' => 0,
        ]);
    }

    public function test_approval_cannot_write_off_more_than_available_stock(): void
    {
        config(['services.osas_supply_incidents.intake_token' => 'test-osas-integration-token']);
        $department = Department::create([
            'code' => 'OSAS-STOCK',
            'name' => 'OSAS Stock Test',
            'is_active' => true,
        ]);
        $supply = Supply::create([
            'sku' => 'OSAS-STOCK-1',
            'name' => 'First aid kit',
            'unit' => 'kits',
            'stock' => 1,
            'minimum_stock' => 0,
            'unit_price' => 0,
            'department_id' => $department->id,
        ]);
        $this->withToken('test-osas-integration-token')
            ->postJson('/api/integrations/osas/supply-incidents', $this->payload())
            ->assertAccepted();
        $item = OsasSupplyIncidentItem::query()->firstOrFail();

        $this->actingAs($this->reviewer(), 'web')
            ->patchJson("/api/osas/supply-incidents/items/{$item->id}/approve", [
                'supply_id' => $supply->id,
                'approved_quantity' => 2,
            ])
            ->assertStatus(422);

        $this->assertDatabaseHas('supplies', ['id' => $supply->id, 'stock' => 1]);
        $this->assertDatabaseHas('osas_supply_incident_items', [
            'id' => $item->id,
            'status' => 'pending_review',
        ]);
        $this->assertDatabaseCount('stock_movements', 0);
    }

    private function payload(string $reportId = 'OSAS-INC-1'): array
    {
        return [
            'report_id' => $reportId,
            'reported_at' => '2026-12-11T10:30:00Z',
            'reported_by_reference' => 'OSAS-USER-42',
            'location' => 'First Aid Room',
            'items' => [[
                'source_item_id' => 'OSAS-FA-210',
                'sku' => 'GAUZE-001',
                'item_name' => 'Sterile gauze',
                'quantity' => 2,
                'unit' => 'packs',
                'incident_type' => 'damaged',
                'incident_date' => '2026-12-11',
                'description' => 'Packaging damaged',
            ]],
        ];
    }

    private function reviewer(): User
    {
        return User::create([
            'id' => (string) Str::uuid(),
            'employee_id' => 'OSAS-REVIEWER-' . Str::upper(Str::random(6)),
            'full_name' => 'OSAS Incident Reviewer',
            'email' => 'osas-reviewer-' . Str::lower(Str::random(6)) . '@example.com',
            'password_hash' => Hash::make('SecretPass123!'),
            'role' => 'PPMO Staff',
            'status' => 'active',
        ]);
    }
}
