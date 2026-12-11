<?php

namespace Tests\Feature;

use App\Models\Asset;
use App\Models\AssetCategory;
use App\Models\Department;
use App\Models\DonationHandoverItem;
use App\Models\DonationHandoverReport;
use App\Models\StockMovement;
use App\Models\Supply;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request as ClientRequest;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Tests\TestCase;

class DonationHandoverTest extends TestCase
{
    use RefreshDatabase;

    public function test_campaign_report_is_staged_and_replay_safe(): void
    {
        config(['services.donations.integration_token' => 'test-integration-secret']);

        $payload = $this->campaignPayload();
        $this->withToken('test-integration-secret')
            ->postJson('/api/integrations/campaign-handover', $payload)
            ->assertAccepted()
            ->assertJsonPath('status', 'pending_review');

        $this->assertDatabaseCount('donation_handover_reports', 1);
        $this->assertDatabaseCount('donation_handover_items', 2);
        $this->assertDatabaseCount('assets', 0);
        $this->assertDatabaseCount('supplies', 0);

        $this->withToken('test-integration-secret')
            ->postJson('/api/integrations/campaign-handover', $payload)
            ->assertOk();

        $changedPayload = $payload;
        $changedPayload['items'][0]['quantity'] = 4;
        $this->withToken('test-integration-secret')
            ->postJson('/api/integrations/campaign-handover', $changedPayload)
            ->assertStatus(409);

        $this->withToken('invalid-integration-secret')
            ->postJson('/api/integrations/campaign-handover', $payload)
            ->assertUnauthorized();
    }

    public function test_new_alumni_donations_create_reviewer_notifications_once(): void
    {
        config(['services.donations.integration_token' => 'test-integration-secret']);
        $ppmoStaff = User::create([
            'id' => (string) Str::uuid(),
            'employee_id' => 'DONATION-NOTIFY-PPMO',
            'full_name' => 'Donation Notification PPMO',
            'email' => 'donation-notify-ppmo@example.com',
            'password_hash' => Hash::make('SecretPass123!'),
            'role' => 'PPMO Staff',
            'status' => 'active',
        ]);
        User::create([
            'id' => (string) Str::uuid(),
            'employee_id' => 'DONATION-NOTIFY-OIC',
            'full_name' => 'Donation Notification OIC',
            'email' => 'donation-notify-oic@example.com',
            'password_hash' => Hash::make('SecretPass123!'),
            'role' => 'OIC',
            'status' => 'active',
        ]);
        User::create([
            'id' => (string) Str::uuid(),
            'employee_id' => 'DONATION-NOTIFY-REQUESTER',
            'full_name' => 'Donation Notification Requester',
            'email' => 'donation-notify-requester@example.com',
            'password_hash' => Hash::make('SecretPass123!'),
            'role' => 'Requester',
            'status' => 'active',
        ]);

        $payload = $this->campaignPayload();
        $this->withToken('test-integration-secret')
            ->postJson('/api/integrations/campaign-handover', $payload)
            ->assertAccepted();

        $this->assertDatabaseCount('transfer_notifications', 3);

        $notifications = $this->actingAs($ppmoStaff, 'web')
            ->getJson('/api/notifications')
            ->assertOk()
            ->assertJsonCount(2, 'data')
            ->assertJsonFragment([
                'source' => 'transfer',
                'type' => 'asset_donation',
                'title' => 'New asset donation from Alumni',
                'url' => '/ppmo/assets',
            ])
            ->assertJsonFragment([
                'source' => 'transfer',
                'type' => 'supply_donation',
                'title' => 'New supply donation from Alumni',
                'url' => '/ppmo/supplies',
            ]);

        $notifications->assertJsonPath('unread_count', 2);
        $this->withToken('test-integration-secret')
            ->postJson('/api/integrations/campaign-handover', $payload)
            ->assertOk();
        $this->assertDatabaseCount('transfer_notifications', 3);
    }

    public function test_mark_all_read_records_donation_item_reads(): void
    {
        config(['services.donations.integration_token' => 'test-integration-secret']);
        $reviewer = User::create([
            'id' => (string) Str::uuid(),
            'employee_id' => 'DONATION-READ-PPMO',
            'full_name' => 'Donation Read PPMO',
            'email' => 'donation-read-ppmo@example.com',
            'password_hash' => Hash::make('SecretPass123!'),
            'role' => 'PPMO Staff',
            'status' => 'active',
        ]);

        $this->withToken('test-integration-secret')
            ->postJson('/api/integrations/campaign-handover', $this->campaignPayload())
            ->assertAccepted();

        $this->actingAs($reviewer, 'web')
            ->patchJson('/api/notifications/read-all')
            ->assertOk();

        $this->assertDatabaseCount('donation_handover_item_reads', 2);
    }

    public function test_individual_item_donations_from_the_same_campaign_are_staged_separately(): void
    {
        config(['services.donations.integration_token' => 'test-integration-secret']);
        config([
            'services.donation_tracking.supabase_url' => 'https://alumni-project.supabase.co',
            'services.donation_tracking.service_role_key' => 'test-alumni-service-role-key',
        ]);
        Http::fake([
            'https://alumni-project.supabase.co/rest/v1/pcms_handover_tracking*' => Http::response([
                ['report_reference' => 'DON-1001'],
            ], 201),
        ]);

        $payload = $this->campaignPayload();
        $payload['submission_type'] = 'item_donation';
        $payload['campaign_ended_at'] = null;
        $payload['report_reference'] = 'DON-1001';
        $payload['items'] = [$payload['items'][0]];
        $payload['items'][0]['source_item_reference'] = 'DON-1001';

        $this->withToken('test-integration-secret')
            ->postJson('/api/integrations/campaign-handover', $payload)
            ->assertAccepted()
            ->assertJsonPath('status', 'pending_review');

        $payload['report_reference'] = 'DON-1002';
        $payload['items'][0]['source_item_reference'] = 'DON-1002';
        $this->withToken('test-integration-secret')
            ->postJson('/api/integrations/campaign-handover', $payload)
            ->assertAccepted()
            ->assertJsonPath('status', 'pending_review');

        $this->assertDatabaseCount('donation_handover_reports', 2);
        $this->assertDatabaseCount('donation_handover_items', 2);
        $this->assertDatabaseCount('assets', 0);

        $item = DonationHandoverItem::query()->firstOrFail();
        $reviewer = User::create([
            'id' => (string) Str::uuid(),
            'employee_id' => 'DONATION-ITEM-REVIEWER',
            'full_name' => 'Donation Item Reviewer',
            'email' => 'donation-item-reviewer@example.com',
            'password_hash' => Hash::make('SecretPass123!'),
            'role' => 'PPMO Staff',
            'status' => 'active',
        ]);
        $this->actingAs($reviewer, 'web')
            ->getJson('/api/notifications')
            ->assertOk()
            ->assertJsonFragment([
                'source' => 'donation',
                'type' => 'asset_donation',
                'url' => '/ppmo/assets',
            ]);

        $this->patchJson("/api/donation-handover-items/{$item->id}/reject", [
            'review_notes' => 'Item does not meet the campaign requirements.',
        ])->assertOk()
            ->assertJsonPath('data.status', 'rejected')
            ->assertJsonPath('tracking.status', 'sent');
        $this->assertDatabaseCount('assets', 0);
        Http::assertSent(function (ClientRequest $request) {
            $payload = $request->data()[0] ?? [];
            return ($payload['report_reference'] ?? '') === 'DON-1001'
                && ($payload['donation_id'] ?? '') === 'DON-1001'
                && ($payload['status'] ?? '') === 'failed'
                && str_contains((string)($payload['pcms_message'] ?? ''), 'does not meet the campaign requirements.');
        });

        $this->withToken('test-integration-secret')
            ->postJson('/api/integrations/campaign-handover', $this->campaignPayload())
            ->assertAccepted();
        $this->assertDatabaseCount('donation_handover_reports', 3);
        $this->assertDatabaseCount('donation_handover_items', 4);
    }

    public function test_inventory_staff_can_review_items_from_notifications_and_create_records(): void
    {
        config(['services.donations.integration_token' => 'test-integration-secret']);
        config([
            'services.donation_tracking.supabase_url' => 'https://alumni-project.supabase.co',
            'services.donation_tracking.service_role_key' => 'test-alumni-service-role-key',
        ]);
        Http::fake([
            'https://alumni-project.supabase.co/rest/v1/pcms_handover_tracking*' => Http::response([
                ['report_reference' => 'BCP-CAMPAIGN-2026-001'],
            ], 201),
        ]);
        Storage::fake('public');

        $department = Department::create([
            'code' => 'DON-TEST',
            'name' => 'Donation Receiving',
            'is_active' => true,
        ]);
        $category = AssetCategory::create([
            'code' => 'DON-EQUIP',
            'name' => 'Donated Equipment',
            'is_active' => true,
        ]);

        $reportResponse = $this->withToken('test-integration-secret')
            ->postJson('/api/integrations/campaign-handover', $this->campaignPayload())
            ->assertAccepted();
        $assetItemId = DonationHandoverItem::query()->where('donation_type', 'asset')->value('id');
        $supplyItemId = DonationHandoverItem::query()->where('donation_type', 'supply')->value('id');

        $reviewer = User::create([
            'id' => (string) Str::uuid(),
            'employee_id' => 'DONATION-REVIEWER',
            'full_name' => 'Donation Reviewer',
            'email' => 'donation-reviewer@example.com',
            'password_hash' => Hash::make('SecretPass123!'),
            'role' => 'PPMO Staff',
            'status' => 'active',
        ]);
        $notifications = $this->actingAs($reviewer, 'web')
            ->getJson('/api/notifications')
            ->assertOk();

        $notifications->assertJsonFragment([
            'source' => 'donation',
            'type' => 'asset_donation',
            'url' => '/ppmo/assets',
        ]);
        $notifications->assertJsonFragment([
            'source' => 'donation',
            'type' => 'supply_donation',
            'url' => '/ppmo/supplies',
        ]);

        $this->patchJson("/api/donation-handover-items/{$assetItemId}/approve", [
            'department_id' => $department->id,
            'category_id' => $category->id,
            'condition' => 'good',
        ])->assertOk()
            ->assertJsonPath('data.status', 'accepted');

        $this->patchJson("/api/donation-handover-items/{$supplyItemId}/approve", [
            'department_id' => $department->id,
        ])->assertOk()
            ->assertJsonPath('data.status', 'accepted')
            ->assertJsonPath('tracking.status', 'sent');

        Http::assertSent(function (ClientRequest $request) {
            $payload = $request->data()[0] ?? [];
            return ($payload['report_reference'] ?? '') === 'BCP-CAMPAIGN-2026-001'
                && ($payload['donation_id'] ?? '') === '42'
                && ($payload['status'] ?? '') === 'received';
        });
        Http::assertSentCount(1);

        $this->assertDatabaseHas('assets', [
            'name' => 'Donated laptop',
            'department_id' => $department->id,
            'category_id' => $category->id,
            'quantity' => 2,
        ]);
        $this->assertDatabaseHas('supplies', [
            'name' => 'Printer paper',
            'department_id' => $department->id,
            'stock' => 20,
            'unit' => 'ream',
        ]);
        $this->assertDatabaseHas('stock_movements', [
            'movement_type' => 'in',
            'quantity' => 20,
            'department_id' => $department->id,
        ]);
        $this->assertDatabaseHas('donation_handover_reports', [
            'report_reference' => 'BCP-CAMPAIGN-2026-001',
            'status' => 'completed',
        ]);

        $reportResponse->assertJsonPath('report_reference', 'BCP-CAMPAIGN-2026-001');
        $this->withToken('test-integration-secret')
            ->getJson('/api/integrations/campaign-handover/BCP-CAMPAIGN-2026-001')
            ->assertOk()
            ->assertJsonPath('status', 'completed')
            ->assertJsonPath('items.0.status', 'accepted');

        $admin = User::create([
            'id' => (string) Str::uuid(),
            'employee_id' => 'DONATION-HISTORY-ADMIN',
            'full_name' => 'Donation History Administrator',
            'email' => 'donation-history-admin@example.com',
            'password_hash' => Hash::make('SecretPass123!'),
            'role' => 'System Administrator',
            'status' => 'active',
        ]);
        $this->actingAs($admin, 'web')
            ->getJson('/api/notifications')
            ->assertOk()
            ->assertJsonFragment([
                'source' => 'donation',
                'type' => 'supply_donation',
                'title' => 'Alumni supply donation approved',
            ]);

        $this->assertSame(1, Asset::count());
        $this->assertSame(1, Supply::count());
        $this->assertSame(1, StockMovement::count());
        $this->assertSame(1, DonationHandoverReport::count());
    }

    public function test_tracking_delivery_failure_is_queued_and_retried(): void
    {
        config(['services.donations.integration_token' => 'test-integration-secret']);
        config([
            'services.donation_tracking.supabase_url' => 'https://alumni-project.supabase.co',
            'services.donation_tracking.service_role_key' => 'test-alumni-service-role-key',
        ]);
        $trackingApiAvailable = false;
        Http::fake(function (ClientRequest $request) use (&$trackingApiAvailable) {
            if (!$trackingApiAvailable) {
                return Http::response([], 503);
            }

            return Http::response([['report_reference' => 'DON-2001']], 201);
        });

        $payload = $this->campaignPayload();
        $payload['submission_type'] = 'item_donation';
        $payload['campaign_ended_at'] = null;
        $payload['report_reference'] = 'DON-2001';
        $payload['items'] = [$payload['items'][0]];
        $payload['items'][0]['source_item_reference'] = 'DON-2001';
        $this->withToken('test-integration-secret')
            ->postJson('/api/integrations/campaign-handover', $payload)
            ->assertAccepted();

        $item = DonationHandoverItem::query()->firstOrFail();
        $reviewer = User::create([
            'id' => (string) Str::uuid(),
            'employee_id' => 'DONATION-RETRY-REVIEWER',
            'full_name' => 'Donation Retry Reviewer',
            'email' => 'donation-retry-reviewer@example.com',
            'password_hash' => Hash::make('SecretPass123!'),
            'role' => 'PPMO Staff',
            'status' => 'active',
        ]);
        $this->actingAs($reviewer, 'web')
            ->patchJson("/api/donation-handover-items/{$item->id}/reject", [
                'review_notes' => 'Rejected for testing the delivery retry.',
            ])
            ->assertOk()
            ->assertJsonPath('tracking.status', 'failed');

        $this->assertDatabaseHas('donation_handover_reports', [
            'report_reference' => 'DON-2001',
            'tracking_sync_status' => 'failed',
        ]);

        $trackingApiAvailable = true;
        $commandStatus = Artisan::call('donations:sync-handover-tracking');
        $this->assertSame(0, $commandStatus, Artisan::output());

        $this->assertDatabaseHas('donation_handover_reports', [
            'report_reference' => 'DON-2001',
            'tracking_sync_status' => 'sent',
        ]);
    }

    public function test_tracking_permission_errors_are_saved_with_supabase_error_code(): void
    {
        config(['services.donations.integration_token' => 'test-integration-secret']);
        config([
            'services.donation_tracking.supabase_url' => 'https://alumni-project.supabase.co',
            'services.donation_tracking.service_role_key' => 'test-alumni-service-role-key',
        ]);
        Http::fake([
            'https://alumni-project.supabase.co/rest/v1/pcms_handover_tracking*' => Http::response([
                'code' => '42501',
                'message' => 'permission denied for table pcms_handover_tracking',
            ], 403),
        ]);

        $payload = $this->campaignPayload();
        $payload['submission_type'] = 'item_donation';
        $payload['campaign_ended_at'] = null;
        $payload['report_reference'] = 'DON-403';
        $payload['items'] = [$payload['items'][0]];
        $payload['items'][0]['source_item_reference'] = 'DON-403';
        $this->withToken('test-integration-secret')
            ->postJson('/api/integrations/campaign-handover', $payload)
            ->assertAccepted();

        $item = DonationHandoverItem::query()->firstOrFail();
        $reviewer = User::create([
            'id' => (string) Str::uuid(),
            'employee_id' => 'DONATION-403-REVIEWER',
            'full_name' => 'Donation Permission Reviewer',
            'email' => 'donation-permission-reviewer@example.com',
            'password_hash' => Hash::make('SecretPass123!'),
            'role' => 'PPMO Staff',
            'status' => 'active',
        ]);

        $this->actingAs($reviewer, 'web')
            ->patchJson("/api/donation-handover-items/{$item->id}/reject", [
                'review_notes' => 'Rejected for permission-error test.',
            ])
            ->assertOk()
            ->assertJsonPath('tracking.status', 'failed');

        $report = DonationHandoverReport::query()->firstOrFail();
        $this->assertSame('failed', $report->tracking_sync_status);
        $this->assertStringContainsString('42501', $report->tracking_sync_error);
        $this->assertStringContainsString('permission denied for table', $report->tracking_sync_error);
        Http::assertSentCount(1);
    }

    public function test_supply_donation_details_can_be_corrected_before_approval(): void
    {
        config(['services.donations.integration_token' => 'test-integration-secret']);

        $payload = $this->campaignPayload();
        $payload['submission_type'] = 'item_donation';
        $payload['campaign_ended_at'] = null;
        $payload['report_reference'] = 'donation-line-1002';
        $payload['items'] = [$payload['items'][1]];
        $payload['items'][0]['source_item_reference'] = 'donation-line-1002';
        $payload['items'][0]['condition'] = 'New';
        $payload['items'][0]['unit_of_measurement'] = 'ream';
        unset($payload['items'][0]['unit']);

        $this->withToken('test-integration-secret')
            ->postJson('/api/integrations/campaign-handover', $payload)
            ->assertAccepted();

        $item = DonationHandoverItem::query()->firstOrFail();
        $department = Department::create([
            'code' => 'DON-EDIT',
            'name' => 'Donation Edit Test',
            'is_active' => true,
        ]);
        $reviewer = User::create([
            'id' => (string) Str::uuid(),
            'employee_id' => 'DONATION-EDIT-REVIEWER',
            'full_name' => 'Donation Edit Reviewer',
            'email' => 'donation-edit-reviewer@example.com',
            'password_hash' => Hash::make('SecretPass123!'),
            'role' => 'PPMO Staff',
            'status' => 'active',
        ]);

        $this->actingAs($reviewer, 'web')
            ->patchJson("/api/donation-handover-items/{$item->id}/details", [
                'item_name' => 'First aid gauze',
                'quantity' => 12,
                'item_data' => [
                    'category' => 'First Aid',
                    'condition' => 'New',
                    'description' => 'Corrected supply details',
                    'unit' => 'packs',
                    'unit_price' => 4.5,
                    'minimum_stock' => 2,
                    'expiration_date' => null,
                    'donor_name' => null,
                ],
            ])
            ->assertOk()
            ->assertJsonPath('data.item_name', 'First aid gauze')
            ->assertJsonPath('data.quantity', 12)
            ->assertJsonPath('data.item_data.unit', 'packs');

        $this->patchJson("/api/donation-handover-items/{$item->id}/approve", [
            'department_id' => $department->id,
        ])->assertOk()
            ->assertJsonPath('data.status', 'accepted');

        $this->assertDatabaseHas('supplies', [
            'name' => 'First aid gauze',
            'department_id' => $department->id,
            'stock' => 12,
            'unit' => 'packs',
            'unit_price' => 4.5,
        ]);
        $this->assertDatabaseHas('activity_logs', [
            'action' => 'donation_item_edited_before_review',
        ]);
    }

    private function campaignPayload(): array
    {
        return [
            'report_reference' => 'BCP-CAMPAIGN-2026-001',
            'campaign_id' => '42',
            'campaign_name' => 'Community Equipment Drive',
            'campaign_ended_at' => now()->subDay()->toDateString(),
            'items' => [
                [
                    'source_item_reference' => 'donation-line-1001',
                    'donation_type' => 'asset',
                    'name' => 'Donated laptop',
                    'quantity' => 2,
                    'brand' => 'Example',
                    'model' => 'Model A',
                    'serial_number' => 'SERIAL-001',
                    'condition' => 'good',
                ],
                [
                    'source_item_reference' => 'donation-line-1002',
                    'donation_type' => 'supply',
                    'name' => 'Printer paper',
                    'quantity' => 20,
                    'unit' => 'ream',
                    'unit_price' => 0,
                ],
            ],
        ];
    }
}
