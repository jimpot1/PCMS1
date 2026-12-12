<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request as ClientRequest;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Tests\TestCase;

class OsasClinicForwardTest extends TestCase
{
    use RefreshDatabase;

    public function test_sync_is_deduplicated_and_pcms_action_persists_across_resync(): void
    {
        $this->configureApi([$this->feedRow()]);
        $this->actingAs($this->custodian(), 'web')
            ->getJson('/api/osas/clinic-forwards?limit=20')
            ->assertOk()
            ->assertJsonPath('data.0.clinic_request_code', 'SRQ-261211-2B06')
            ->assertJsonPath('data.0.status', 'Forwarded');
        Http::assertSentCount(1);
        Http::assertSent(function (ClientRequest $request): bool {
            parse_str((string) parse_url($request->url(), PHP_URL_QUERY), $query);
            return ! array_key_exists('custodian_status', $query);
        });

        $this->patchJson('/api/osas/clinic-forwards/SRQ-261211-2B06/provide')
            ->assertOk()
            ->assertJsonPath('data.status', 'Provided')
            ->assertJsonPath('data.provided_by', 'Clinic Custodian')
            ->assertJsonPath('data.osas_sync_status', 'synced')
            ->assertJsonPath('meta.osas_sync_status', 'synced');
        Http::assertSentCount(2);
        Http::assertSent(function (ClientRequest $request): bool {
            parse_str((string) parse_url($request->url(), PHP_URL_QUERY), $query);
            $payload = $request->data();
            return $request->method() === 'PATCH'
                && ($query['clinic_request_code'] ?? null) === 'eq.SRQ-261211-2B06'
                && ($payload['custodian_status'] ?? null) === 'Provided'
                && ($payload['provided_by'] ?? null) === 'Clinic Custodian'
                && ! empty($payload['provided_at'])
                && $request->hasHeader('Prefer', 'return=representation');
        });

        $this->configureApi([$this->feedRow()]);
        $this->getJson('/api/osas/clinic-forwards?status=Provided')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.status', 'Provided');

        $this->assertDatabaseCount('forwarded_clinic_requests', 1);
        $this->assertDatabaseHas('forwarded_clinic_requests', [
            'clinic_request_code' => 'SRQ-261211-2B06',
            'local_status' => 'Provided',
            'local_action_by' => 'Clinic Custodian',
            'osas_sync_status' => 'synced',
        ]);
    }

    public function test_details_items_and_unable_to_provide_are_renderable_and_persistent(): void
    {
        $this->configureApi([$this->feedRow()]);
        $this->actingAs($this->custodian(), 'web')
            ->getJson('/api/osas/clinic-forwards')
            ->assertOk()
            ->assertJsonPath('data.0.feed_data.details_json', '{"items":[{"item_name":"Bandage","quantity":2,"unit":"packs","sku":"B-1","batch":"LOT-9","expiry":"2027-05-01"}]}');

        $this->patchJson('/api/osas/clinic-forwards/SRQ-261211-2B06/unable-to-provide', [])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('remarks');

        $this->patchJson('/api/osas/clinic-forwards/SRQ-261211-2B06/unable-to-provide', [
            'remarks' => 'Out of stock at the custodian office.',
        ])
            ->assertOk()
            ->assertJsonPath('data.status', 'Unable to Provide')
            ->assertJsonPath('data.local_remarks', 'Out of stock at the custodian office.')
            ->assertJsonPath('data.osas_sync_status', 'synced');
        Http::assertSent(function (ClientRequest $request): bool {
            if ($request->method() !== 'PATCH') {
                return false;
            }

            $payload = $request->data();
            return ($payload['custodian_status'] ?? null) === 'Unable to Provide'
                && ($payload['provided_by'] ?? null) === 'Clinic Custodian'
                && ($payload['forward_notes'] ?? null) === 'Out of stock at the custodian office.'
                && ! array_key_exists('provided_at', $payload);
        });
    }

    public function test_failed_osas_callback_keeps_the_pcms_decision_and_marks_it_for_retry(): void
    {
        config([
            'services.osas_clinic_forwards.url' => 'https://osas.example.test',
            'services.osas_clinic_forwards.service_role_key' => 'test-osas-service-role-key',
        ]);
        $row = $this->feedRow();
        Http::fake(function (ClientRequest $request) use ($row) {
            if ($request->method() === 'PATCH') {
                return Http::response(['message' => 'temporary outage'], 500);
            }

            return Http::response([$row], 200);
        });

        $this->actingAs($this->custodian(), 'web')
            ->getJson('/api/osas/clinic-forwards?limit=20')
            ->assertOk();

        $this->patchJson('/api/osas/clinic-forwards/SRQ-261211-2B06/provide')
            ->assertOk()
            ->assertJsonPath('data.local_status', 'Provided')
            ->assertJsonPath('data.osas_sync_status', 'failed')
            ->assertJsonPath('meta.osas_sync_status', 'failed')
            ->assertJsonPath('meta.osas_sync_warning', 'The decision is saved in PCMS, but OSAS did not confirm the update. PCMS will retry automatically.');

        $this->assertDatabaseHas('forwarded_clinic_requests', [
            'clinic_request_code' => 'SRQ-261211-2B06',
            'local_status' => 'Provided',
            'osas_sync_status' => 'failed',
        ]);
    }

    public function test_missing_postgres_read_grant_returns_actionable_error(): void
    {
        config([
            'services.osas_clinic_forwards.url' => 'https://osas.example.test',
            'services.osas_clinic_forwards.service_role_key' => 'test-osas-service-role-key',
        ]);
        Http::fake(fn () => Http::response([
            'code' => '42501',
            'message' => 'permission denied for table clinic_custodian_forwards',
        ], 403));

        $this->actingAs($this->custodian(), 'web')
            ->getJson('/api/osas/clinic-forwards')
            ->assertOk()
            ->assertJsonPath('data', [])
            ->assertJsonPath(
                'meta.sync_warning',
                'OSAS denied read access to clinic_custodian_forwards. Ask the OSAS team to authorize this backend role for the existing table.',
            )
            ->assertDontSee('test-osas-service-role-key');
    }

    private function configureApi(array $rows): void
    {
        config([
            'services.osas_clinic_forwards.url' => 'https://osas.example.test',
            'services.osas_clinic_forwards.service_role_key' => 'test-osas-service-role-key',
        ]);
        Http::fake(function (ClientRequest $request) use ($rows) {
            if ($request->method() === 'PATCH') {
                return Http::response([array_merge($rows[0], $request->data())], 200);
            }

            return Http::response($rows, 200);
        });
    }

    private function feedRow(): array
    {
        return [
            'clinic_request_code' => 'SRQ-261211-2B06',
            'clinic_request_id' => 'clinic-request-1',
            'emergency_case_code' => 'EM-1001',
            'item_name' => 'Bandage',
            'quantity' => 2,
            'unit' => 'packs',
            'request_type' => 'equipment',
            'campus_id' => 'main',
            'campus_name' => 'Main Campus',
            'urgency' => 'High',
            'clinic_notes' => 'Please provide promptly.',
            'clinic_status_snapshot' => 'Approved',
            'forwarded_by' => 'OSAS Nurse',
            'forwarded_at' => '2026-12-11T10:30:00Z',
            'custodian_status' => 'Forwarded',
            'details_json' => '{"items":[{"item_name":"Bandage","quantity":2,"unit":"packs","sku":"B-1","batch":"LOT-9","expiry":"2027-05-01"}]}',
        ];
    }

    private function custodian(): User
    {
        return User::create([
            'id' => (string) Str::uuid(),
            'employee_id' => 'CLINIC-CUSTODIAN-' . Str::upper(Str::random(6)),
            'full_name' => 'Clinic Custodian',
            'email' => 'clinic-custodian-' . Str::lower(Str::random(6)) . '@example.com',
            'password_hash' => Hash::make('SecretPass123!'),
            'role' => 'Property Custodian',
            'status' => 'active',
        ]);
    }
}
