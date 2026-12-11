<?php

namespace App\Http\Controllers;

use App\Models\Asset;
use App\Models\AssetCategory;
use App\Models\AssetUnit;
use App\Models\Department;
use App\Models\DonationHandoverItem;
use App\Models\DonationHandoverReport;
use App\Models\StockMovement;
use App\Models\Supply;
use App\Models\User;
use App\Services\AssetQrCodeService;
use App\Services\AssetUnitService;
use App\Services\DonationHandoverTrackingService;
use App\Services\LowStockRequisitionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class DonationHandoverController
{
    public function receive(Request $request): JsonResponse
    {
        if ($response = $this->integrationAuthResponse($request)) {
            return $response;
        }

        $submissionType = (string) $request->input('submission_type', 'campaign_report');
        $campaignEndDateRules = ['nullable', 'date'];
        if ($submissionType !== 'item_donation') {
            $campaignEndDateRules[] = 'required';
            $campaignEndDateRules[] = 'before_or_equal:today';
        }

        $validated = $request->validate([
            'submission_type' => ['sometimes', Rule::in(['campaign_report', 'item_donation'])],
            'report_reference' => ['required', 'string', 'max:80', 'regex:/^[A-Za-z0-9._-]+$/'],
            'campaign_id' => ['required', 'string', 'max:80'],
            'campaign_name' => ['required', 'string', 'max:180'],
            'campaign_ended_at' => $campaignEndDateRules,
            'items' => ['required', 'array', 'min:1', 'max:100'],
            'items.*' => ['required', 'array:source_item_reference,donation_type,name,quantity,brand,model,serial_number,description,category,condition,unit,unit_of_measurement,unit_price,minimum_stock,expiration_date,estimated_value,donor_name'],
            'items.*.source_item_reference' => ['required', 'string', 'max:80', 'distinct'],
            'items.*.donation_type' => ['required', Rule::in(['asset', 'supply'])],
            'items.*.name' => ['required', 'string', 'max:180'],
            'items.*.quantity' => ['required', 'integer', 'min:1'],
            'items.*.brand' => ['nullable', 'string', 'max:120'],
            'items.*.model' => ['nullable', 'string', 'max:120'],
            'items.*.serial_number' => ['nullable', 'string', 'max:120'],
            'items.*.description' => ['nullable', 'string', 'max:4000'],
            'items.*.category' => ['nullable', 'string', 'max:100'],
            'items.*.condition' => ['nullable', 'string', 'max:80'],
            'items.*.unit' => ['nullable', 'string', 'max:40'],
            'items.*.unit_of_measurement' => ['nullable', 'string', 'max:40'],
            'items.*.unit_price' => ['nullable', 'numeric', 'min:0'],
            'items.*.minimum_stock' => ['nullable', 'integer', 'min:0'],
            'items.*.expiration_date' => ['nullable', 'date'],
            'items.*.estimated_value' => ['nullable', 'numeric', 'min:0'],
            'items.*.donor_name' => ['nullable', 'string', 'max:150'],
        ]);
        $validated['submission_type'] = $validated['submission_type'] ?? 'campaign_report';
        foreach ($validated['items'] as $index => &$item) {
            $unit = trim((string) ($item['unit'] ?? ''));
            $legacyUnit = trim((string) ($item['unit_of_measurement'] ?? ''));
            if ($unit !== '' && $legacyUnit !== '' && strcasecmp($unit, $legacyUnit) !== 0) {
                throw ValidationException::withMessages([
                    "items.{$index}.unit" => ['The unit and unit_of_measurement values must match.'],
                ]);
            }
            if ($unit === '' && $legacyUnit !== '') {
                $item['unit'] = $legacyUnit;
            }
            unset($item['unit_of_measurement']);
        }
        unset($item);
        if ($validated['submission_type'] === 'item_donation' && count($validated['items']) !== 1) {
            throw ValidationException::withMessages([
                'items' => ['An individual item donation must contain exactly one donated item.'],
            ]);
        } elseif ($validated['submission_type'] === 'item_donation'
            && $validated['items'][0]['source_item_reference'] !== $validated['report_reference']) {
            throw ValidationException::withMessages([
                'report_reference' => ['The individual donation report reference must match its source item reference.'],
            ]);
        }

        foreach ($validated['items'] as $index => $item) {
            if (
                $item['donation_type'] === 'asset'
                && isset($item['condition'])
                && ! in_array($item['condition'], ['good', 'needs_repair', 'damaged', 'under_inspection', 'unserviceable'], true)
            ) {
                throw ValidationException::withMessages([
                    "items.{$index}.condition" => ['The condition is not valid for an asset donation.'],
                ]);
            }
            if ($item['donation_type'] === 'supply' && empty($item['unit'])) {
                throw ValidationException::withMessages([
                    "items.{$index}.unit" => ['The unit field is required for supply donations.'],
                ]);
            }
        }

        $canonicalPayload = $this->sortKeysRecursively($validated);
        $payloadHash = hash('sha256', json_encode($canonicalPayload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
        $existing = DonationHandoverReport::query()
            ->where('report_reference', $validated['report_reference'])
            ->with('items')
            ->first();

        if ($existing) {
            if (! hash_equals($existing->payload_hash, $payloadHash)) {
                return response()->json([
                    'message' => 'This report reference was already used with a different payload.',
                ], 409);
            }

            return response()->json($this->reportReceipt($existing), 200);
        }

        $existingCampaign = $validated['submission_type'] === 'campaign_report'
            ? DonationHandoverReport::query()
                ->where('source_system', 'BCP AMS')
                ->where('external_campaign_id', $validated['campaign_id'])
                ->where('submission_type', 'campaign_report')
                ->first()
            : null;
        if ($existingCampaign) {
            return response()->json([
                'message' => 'This campaign already has a handover report.',
                'report_reference' => $existingCampaign->report_reference,
            ], 409);
        }

        try {
            $report = DB::transaction(function () use ($validated, $payloadHash) {
                $report = DonationHandoverReport::create([
                    'source_system' => 'BCP AMS',
                    'external_campaign_id' => $validated['campaign_id'],
                    'report_reference' => $validated['report_reference'],
                    'campaign_name' => $validated['campaign_name'],
                    'campaign_ended_at' => $validated['campaign_ended_at'] ?? null,
                    'submission_type' => $validated['submission_type'],
                    'campaign_report_key' => $validated['submission_type'] === 'campaign_report'
                        ? $validated['campaign_id']
                        : null,
                    'payload_hash' => $payloadHash,
                    'status' => 'pending_review',
                ]);

                foreach ($validated['items'] as $item) {
                    DonationHandoverItem::create([
                        'report_id' => $report->id,
                        'source_item_reference' => $item['source_item_reference'],
                        'donation_type' => $item['donation_type'],
                        'item_name' => $item['name'],
                        'quantity' => $item['quantity'],
                        'item_data' => Arr::only($item, [
                            'brand',
                            'model',
                            'serial_number',
                            'description',
                            'category',
                            'condition',
                            'unit',
                            'unit_price',
                            'minimum_stock',
                            'expiration_date',
                            'estimated_value',
                            'donor_name',
                        ]),
                        'status' => 'pending_review',
                    ]);
                }

                $this->notifyReviewersOfIncomingDonations($report, $validated['items']);

                return $report->load('items');
            });
        } catch (QueryException $exception) {
            $existing = DonationHandoverReport::query()
                ->where('report_reference', $validated['report_reference'])
                ->with('items')
                ->first();

            if ($existing && hash_equals($existing->payload_hash, $payloadHash)) {
                return response()->json($this->reportReceipt($existing), 200);
            }

            $existingCampaign = $validated['submission_type'] === 'campaign_report'
                ? DonationHandoverReport::query()
                    ->where('source_system', 'BCP AMS')
                    ->where('external_campaign_id', $validated['campaign_id'])
                    ->where('submission_type', 'campaign_report')
                    ->first()
                : null;
            if ($existingCampaign) {
                return response()->json([
                    'message' => 'This campaign already has a handover report.',
                    'report_reference' => $existingCampaign->report_reference,
                ], 409);
            }

            throw $exception;
        }

        return response()->json($this->reportReceipt($report), 202);
    }

    private function notifyReviewersOfIncomingDonations(DonationHandoverReport $report, array $items): void
    {
        if (! Schema::hasTable('transfer_notifications')) {
            throw new \RuntimeException('The transfer_notifications table is required to notify reviewers about donations.');
        }

        $hasNavigationTarget = Schema::hasColumn('transfer_notifications', 'navigation_target');
        $itemsByType = collect($items)->groupBy('donation_type');

        foreach (['asset', 'supply'] as $donationType) {
            $typeItems = $itemsByType->get($donationType, collect());
            if ($typeItems->isEmpty()) {
                continue;
            }

            $module = $donationType === 'asset' ? 'assets' : 'supplies';
            $roles = $donationType === 'asset'
                ? ['System Administrator', 'PPMO Staff', 'Property Custodian']
                : ['System Administrator', 'PPMO Staff', 'Property Custodian', 'OIC'];
            $recipients = User::query()
                ->where('status', 'active')
                ->whereIn('role', $roles)
                ->get(['id', 'role']);

            foreach ($recipients as $recipient) {
                $notification = [
                    'transfer_id' => null,
                    'recipient_id' => $recipient->id,
                    'recipient_role' => $recipient->role,
                    'type' => $donationType . '_donation',
                    'title' => 'New ' . $donationType . ' donation from Alumni',
                    'message' => "Report [{$report->report_reference}] from Alumni has {$typeItems->count()} {$donationType} item(s) awaiting review.",
                    'created_at' => now(),
                    'updated_at' => now(),
                ];

                if ($hasNavigationTarget) {
                    $notification['navigation_target'] = match ($recipient->role) {
                        'System Administrator' => '/?page=' . $module,
                        'PPMO Staff' => '/ppmo/' . $module,
                        default => '/oic/' . $module,
                    };
                }

                DB::table('transfer_notifications')->insert($notification);
            }
        }
    }

    public function reportStatus(Request $request, string $reportReference): JsonResponse
    {
        if ($response = $this->integrationAuthResponse($request)) {
            return $response;
        }

        $report = DonationHandoverReport::query()
            ->where('report_reference', $reportReference)
            ->with('items:id,report_id,source_item_reference,donation_type,status,review_notes,asset_id,supply_id')
            ->firstOrFail();

        return response()->json($this->reportReceipt($report, includeItems: true));
    }

    public function referenceData(): JsonResponse
    {
        return response()->json([
            'departments' => Department::query()->where('is_active', true)->orderBy('name')->get(['id', 'name', 'code']),
            'asset_categories' => AssetCategory::query()->where('is_active', true)->orderBy('name')->get(['id', 'name', 'code']),
        ]);
    }

    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'type' => ['nullable', Rule::in(['asset', 'supply'])],
        ]);

        $items = DonationHandoverItem::query()
            ->where('status', 'pending_review')
            ->when($validated['type'] ?? null, fn ($query, $type) => $query->where('donation_type', $type))
            ->with('report:id,source_system,report_reference,campaign_name,campaign_ended_at')
            ->orderBy('created_at')
            ->limit(100)
            ->get();

        return response()->json(['data' => $items]);
    }

    public function approve(Request $request, DonationHandoverItem $item): JsonResponse
    {
        $user = $request->user();
        $allowedRoles = $item->donation_type === 'asset'
            ? ['System Administrator', 'PPMO Staff', 'Property Custodian']
            : ['System Administrator', 'PPMO Staff', 'Property Custodian', 'OIC'];

        abort_unless(in_array($user?->role, $allowedRoles, true), 403, 'Your role cannot verify this donation type.');

        $validated = $request->validate([
            'department_id' => ['required', 'integer', 'exists:departments,id'],
            'category_id' => [
                Rule::requiredIf($item->donation_type === 'asset'),
                'nullable',
                'integer',
                'exists:asset_categories,id',
            ],
            'condition' => [
                Rule::requiredIf($item->donation_type === 'asset'),
                'nullable',
                Rule::in(['good', 'needs_repair', 'damaged', 'under_inspection', 'unserviceable']),
            ],
            'review_notes' => ['nullable', 'string', 'max:2000'],
        ]);

        $result = DB::transaction(function () use ($item, $validated, $user, $request) {
            $lockedItem = DonationHandoverItem::query()->lockForUpdate()->findOrFail($item->id);
            abort_unless($lockedItem->status === 'pending_review', 409, 'This donation has already been reviewed.');

            if ($lockedItem->donation_type === 'asset') {
                $record = $this->createAssetFromDonation($lockedItem, $validated, $user, $request);
                $lockedItem->asset_id = $record->id;
            } else {
                $record = $this->createSupplyFromDonation($lockedItem, $validated, $user, $request);
                $lockedItem->supply_id = $record->id;
            }

            $lockedItem->status = 'accepted';
            $lockedItem->review_notes = $validated['review_notes'] ?? null;
            $lockedItem->reviewed_by = $user->id;
            $lockedItem->reviewed_at = now();
            $lockedItem->save();
            $this->refreshReportStatus($lockedItem->report_id);

            return $lockedItem->fresh(['asset', 'supply', 'report']);
        });

        return response()->json([
            'data' => $result,
            'tracking' => $this->syncTrackingAfterReview($result->report),
        ]);
    }

    public function reject(Request $request, DonationHandoverItem $item): JsonResponse
    {
        $user = $request->user();
        $allowedRoles = $item->donation_type === 'asset'
            ? ['System Administrator', 'PPMO Staff', 'Property Custodian']
            : ['System Administrator', 'PPMO Staff', 'Property Custodian', 'OIC'];
        abort_unless(in_array($user?->role, $allowedRoles, true), 403, 'Your role cannot review this donation type.');

        $validated = $request->validate([
            'review_notes' => ['required', 'string', 'max:2000'],
        ]);

        $item = DB::transaction(function () use ($item, $validated, $user) {
            $lockedItem = DonationHandoverItem::query()->lockForUpdate()->findOrFail($item->id);
            abort_unless($lockedItem->status === 'pending_review', 409, 'This donation has already been reviewed.');

            $lockedItem->status = 'rejected';
            $lockedItem->review_notes = $validated['review_notes'];
            $lockedItem->reviewed_by = $user->id;
            $lockedItem->reviewed_at = now();
            $lockedItem->save();
            $this->refreshReportStatus($lockedItem->report_id);

            return $lockedItem->fresh('report');
        });

        return response()->json([
            'data' => $item,
            'tracking' => $this->syncTrackingAfterReview($item->report),
        ]);
    }

    public function updatePendingItem(Request $request, DonationHandoverItem $item): JsonResponse
    {
        $user = $request->user();
        $allowedRoles = $item->donation_type === 'asset'
            ? ['System Administrator', 'PPMO Staff', 'Property Custodian']
            : ['System Administrator', 'PPMO Staff', 'Property Custodian', 'OIC'];
        abort_unless(in_array($user?->role, $allowedRoles, true), 403, 'Your role cannot edit this donation type.');

        $assetConditions = ['good', 'needs_repair', 'damaged', 'under_inspection', 'unserviceable'];
        $validated = $request->validate([
            'item_name' => ['required', 'string', 'max:180'],
            'quantity' => ['required', 'integer', 'min:1'],
            'item_data' => ['required', 'array:brand,model,serial_number,description,category,condition,unit,unit_of_measurement,unit_price,minimum_stock,expiration_date,estimated_value,donor_name'],
            'item_data.brand' => ['nullable', 'string', 'max:120'],
            'item_data.model' => ['nullable', 'string', 'max:120'],
            'item_data.serial_number' => ['nullable', 'string', 'max:120'],
            'item_data.description' => ['nullable', 'string', 'max:4000'],
            'item_data.category' => ['nullable', 'string', 'max:100'],
            'item_data.condition' => [
                'nullable',
                $item->donation_type === 'asset' ? Rule::in($assetConditions) : 'string',
                'max:80',
            ],
            'item_data.unit' => ['nullable', 'string', 'max:40'],
            'item_data.unit_of_measurement' => ['nullable', 'string', 'max:40'],
            'item_data.unit_price' => ['nullable', 'numeric', 'min:0'],
            'item_data.minimum_stock' => ['nullable', 'integer', 'min:0'],
            'item_data.expiration_date' => ['nullable', 'date'],
            'item_data.estimated_value' => ['nullable', 'numeric', 'min:0'],
            'item_data.donor_name' => ['nullable', 'string', 'max:150'],
        ]);

        $itemData = $validated['item_data'];
        $unit = trim((string) ($itemData['unit'] ?? ''));
        $legacyUnit = trim((string) ($itemData['unit_of_measurement'] ?? ''));
        if ($unit !== '' && $legacyUnit !== '' && strcasecmp($unit, $legacyUnit) !== 0) {
            throw ValidationException::withMessages([
                'item_data.unit' => ['The unit and unit_of_measurement values must match.'],
            ]);
        }
        if ($unit === '' && $legacyUnit !== '') {
            $itemData['unit'] = $legacyUnit;
        }
        unset($itemData['unit_of_measurement']);
        if ($item->donation_type === 'supply' && trim((string) ($itemData['unit'] ?? '')) === '') {
            throw ValidationException::withMessages([
                'item_data.unit' => ['A unit of measurement is required for supply donations.'],
            ]);
        }

        $updatedItem = DB::transaction(function () use ($item, $validated, $itemData, $user, $request) {
            $lockedItem = DonationHandoverItem::query()->lockForUpdate()->findOrFail($item->id);
            abort_unless($lockedItem->status === 'pending_review', 409, 'Only pending donations can be edited.');

            $before = [
                'item_name' => $lockedItem->item_name,
                'quantity' => $lockedItem->quantity,
                'item_data' => $lockedItem->item_data ?? [],
            ];
            $lockedItem->update([
                'item_name' => trim($validated['item_name']),
                'quantity' => $validated['quantity'],
                'item_data' => $itemData,
            ]);

            DB::table('activity_logs')->insert([
                'action' => 'donation_item_edited_before_review',
                'payload' => json_encode([
                    'action' => 'donation_item_edited_before_review',
                    'report_reference' => $lockedItem->report->report_reference,
                    'source_item_reference' => $lockedItem->source_item_reference,
                    'before' => $before,
                    'after' => [
                        'item_name' => $lockedItem->item_name,
                        'quantity' => $lockedItem->quantity,
                        'item_data' => $lockedItem->item_data,
                    ],
                    'user' => $user?->email ?? 'system',
                    'ip' => $request->ip(),
                ]),
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            return $lockedItem->fresh(['asset', 'supply', 'report']);
        });

        return response()->json(['data' => $updatedItem]);
    }

    private function integrationAuthResponse(Request $request): ?JsonResponse
    {
        $expected = (string) config('services.donations.integration_token');
        if ($expected === '') {
            return response()->json(['message' => 'The donation integration is not configured.'], 503);
        }

        $provided = (string) $request->bearerToken();
        if ($provided === '' || ! hash_equals($expected, $provided)) {
            return response()->json(['message' => 'Invalid integration credentials.'], 401);
        }

        return null;
    }

    private function reportReceipt(DonationHandoverReport $report, bool $includeItems = false): array
    {
        $receipt = [
            'report_reference' => $report->report_reference,
            'status' => $report->status,
            'tracking_sync_status' => $report->tracking_sync_status,
            'message' => $report->status === 'pending_review'
                ? 'Campaign handover received and is awaiting custodian review.'
                : 'Campaign handover status retrieved.',
        ];

        if ($includeItems) {
            $receipt['items'] = $report->items->map(fn (DonationHandoverItem $item) => [
                'source_item_reference' => $item->source_item_reference,
                'donation_type' => $item->donation_type,
                'status' => $item->status,
                'review_notes' => $item->review_notes,
                'asset_id' => $item->asset_id,
                'supply_id' => $item->supply_id,
            ])->values();
        }

        return $receipt;
    }

    private function createAssetFromDonation(
        DonationHandoverItem $item,
        array $validated,
        $user,
        Request $request,
    ): Asset {
        $data = $item->item_data ?? [];
        $condition = $validated['condition'];
        $status = match ($condition) {
            'needs_repair', 'under_inspection' => 'maintenance',
            'damaged' => 'damaged',
            'unserviceable' => 'unserviceable',
            default => 'available',
        };
        $propertyNumber = $this->generatePropertyNumber();
        $asset = Asset::create([
            'asset_id' => $propertyNumber,
            'property_number' => $propertyNumber,
            'serial_number' => $data['serial_number'] ?? null,
            'name' => $item->item_name,
            'brand' => $data['brand'] ?? null,
            'model' => $data['model'] ?? null,
            'description' => $data['description'] ?? null,
            'category_id' => $validated['category_id'],
            'department_id' => $validated['department_id'],
            'location' => null,
            'condition' => $condition,
            'status' => $status,
            'purchase_cost' => $data['estimated_value'] ?? null,
            'quantity' => $item->quantity,
            'available_quantity' => $status === 'available' ? $item->quantity : 0,
            'remarks' => $this->donationRemarks($item, $validated['review_notes'] ?? null),
        ]);
        $asset->update(['qr_code_path' => AssetQrCodeService::generate($asset)]);

        app(AssetUnitService::class)->createForAsset($asset);
        if ($status !== 'available') {
            AssetUnit::query()
                ->where('asset_id', $asset->id)
                ->update(['status' => $status, 'condition' => $condition]);
        }

        DB::table('activity_logs')->insert([
            'action' => 'donated_asset_accepted',
            'payload' => json_encode([
                'action' => 'donated_asset_accepted',
                'asset_id' => $asset->id,
                'property_number' => $asset->property_number,
                'campaign_report' => $item->report->report_reference,
                'source_item_reference' => $item->source_item_reference,
                'user' => $user->email,
                'ip' => $request->ip(),
            ]),
            'status' => 'active',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return $asset;
    }

    private function createSupplyFromDonation(
        DonationHandoverItem $item,
        array $validated,
        $user,
        Request $request,
    ): Supply {
        $data = $item->item_data ?? [];
        $supply = Supply::create([
            'sku' => $this->generateSupplySku(),
            'name' => $item->item_name,
            'unit' => trim((string) ($data['unit'] ?? $data['unit_of_measurement'] ?? '')) ?: 'pieces',
            'category' => $data['category'] ?? null,
            'description' => $data['description'] ?? null,
            'stock' => $item->quantity,
            'minimum_stock' => $data['minimum_stock'] ?? 0,
            'unit_price' => $data['unit_price'] ?? 0,
            'expiration_date' => $data['expiration_date'] ?? null,
            'department_id' => $validated['department_id'],
        ]);

        StockMovement::create([
            'supply_id' => $supply->id,
            'movement_type' => 'in',
            'quantity' => $item->quantity,
            'department_id' => $validated['department_id'],
            'requested_by' => $user->id,
            'issued_by' => $user->id,
            'notes' => $this->donationRemarks($item, $validated['review_notes'] ?? null),
        ]);

        app(LowStockRequisitionService::class)->sync($supply);

        DB::table('activity_logs')->insert([
            'action' => 'donated_supply_accepted',
            'payload' => json_encode([
                'action' => 'donated_supply_accepted',
                'supply_id' => $supply->id,
                'sku' => $supply->sku,
                'name' => $supply->name,
                'quantity' => $item->quantity,
                'department_id' => $supply->department_id,
                'campaign_report' => $item->report->report_reference,
                'source_item_reference' => $item->source_item_reference,
                'user' => $user->email,
                'ip' => $request->ip(),
            ]),
            'status' => 'active',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return $supply;
    }

    private function generatePropertyNumber(): string
    {
        $sequence = Asset::withTrashed()->count() + 1;
        do {
            $number = sprintf('BCP-PPMO-%s-%06d', now()->format('Y'), $sequence++);
        } while (Asset::withTrashed()->where('property_number', $number)->exists());

        return $number;
    }

    private function generateSupplySku(): string
    {
        do {
            $sku = sprintf('SUP-%s-%06d', now()->format('Y'), Supply::max('id') + 1);
        } while (Supply::where('sku', $sku)->exists());

        return $sku;
    }

    private function donationRemarks(DonationHandoverItem $item, ?string $reviewNotes): string
    {
        $remarks = "Donated through campaign {$item->report->campaign_name} ({$item->report->report_reference}).";

        return $reviewNotes ? "{$remarks} Review: {$reviewNotes}" : $remarks;
    }

    private function refreshReportStatus(int $reportId): void
    {
        $pendingCount = DonationHandoverItem::query()
            ->where('report_id', $reportId)
            ->where('status', 'pending_review')
            ->count();
        $reviewedCount = DonationHandoverItem::query()
            ->where('report_id', $reportId)
            ->whereIn('status', ['accepted', 'rejected'])
            ->count();

        $status = $pendingCount === 0
            ? 'completed'
            : ($reviewedCount > 0 ? 'partially_processed' : 'pending_review');

        $report = DonationHandoverReport::query()->findOrFail($reportId);
        $report->status = $status;
        if ($status === 'completed' && $report->tracking_sync_status !== 'sent') {
            $report->tracking_sync_status = 'pending';
        }
        $report->save();
    }

    private function syncTrackingAfterReview(DonationHandoverReport $report): array
    {
        if ($report->status !== 'completed') {
            return ['status' => 'pending'];
        }

        try {
            $status = app(DonationHandoverTrackingService::class)
                ->syncCompletedReport((int)$report->id);

            return ['status' => $status];
        } catch (\Throwable $exception) {
            Log::error('Donation handover decision could not be sent to Alumni tracking.', [
                'report_reference' => $report->report_reference,
                'error' => $exception->getMessage(),
            ]);

            return [
                'status' => 'failed',
                'message' => 'The decision was saved. Alumni tracking will be retried automatically.',
            ];
        }
    }

    private function sortKeysRecursively(array $value): array
    {
        ksort($value);
        foreach ($value as &$item) {
            if (is_array($item)) {
                $item = $this->sortKeysRecursively($item);
            }
        }

        return $value;
    }
}
