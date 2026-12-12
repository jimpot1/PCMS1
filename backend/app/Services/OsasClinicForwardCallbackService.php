<?php

namespace App\Services;

use App\Models\ForwardedClinicRequest;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use RuntimeException;
use Throwable;

class OsasClinicForwardCallbackService
{
    public function syncDecision(ForwardedClinicRequest $record): string
    {
        $now = now();
        $claimed = ForwardedClinicRequest::query()
            ->whereKey($record->id)
            ->where(function ($query) use ($now): void {
                $query->whereIn('osas_sync_status', ['pending', 'failed'])
                    ->orWhere(function ($stale) use ($now): void {
                        $stale->where('osas_sync_status', 'sending')
                            ->where('osas_sync_attempted_at', '<', $now->copy()->subMinutes(5));
                    });
            })
            ->update([
                'osas_sync_status' => 'sending',
                'osas_sync_attempted_at' => $now,
                'osas_sync_error' => null,
                'updated_at' => $now,
            ]);

        if ($claimed === 0) {
            return (string) ForwardedClinicRequest::query()->whereKey($record->id)->value('osas_sync_status');
        }

        try {
            $baseUrl = rtrim((string) config('services.osas_clinic_forwards.url'), '/');
            $serviceRoleKey = trim((string) config('services.osas_clinic_forwards.service_role_key'));
            $parts = parse_url($baseUrl);
            if (
                $baseUrl === ''
                || $serviceRoleKey === ''
                || ! is_array($parts)
                || strtolower((string) ($parts['scheme'] ?? '')) !== 'https'
                || empty($parts['host'])
                || ! empty($parts['user'])
                || ! empty($parts['pass'])
                || ! empty($parts['query'])
                || ! empty($parts['fragment'])
                || ! in_array($parts['path'] ?? '', ['', '/'], true)
            ) {
                throw new RuntimeException('OSAS clinic synchronization is not configured with a valid HTTPS URL and server key.');
            }

            if (! in_array($record->local_status, ['Provided', 'Unable to Provide'], true)) {
                throw new RuntimeException('The PCMS clinic decision has an unsupported status.');
            }

            $payload = [
                'custodian_status' => $record->local_status,
                'provided_by' => $record->local_action_by,
            ];
            if ($record->local_status === 'Provided') {
                $payload['provided_at'] = $record->local_action_at?->toIso8601String();
            } else {
                $payload['forward_notes'] = $record->local_remarks;
            }

            $endpoint = $baseUrl . '/rest/v1/clinic_custodian_forwards?clinic_request_code=eq.'
                . rawurlencode($record->clinic_request_code);
            $response = Http::acceptJson()
                ->withHeaders([
                    'apikey' => $serviceRoleKey,
                    'Authorization' => 'Bearer ' . $serviceRoleKey,
                    'Content-Type' => 'application/json',
                    'Prefer' => 'return=representation',
                    'User-Agent' => 'PCMS-Backend/1.0',
                ])
                ->connectTimeout(2)
                ->timeout(5)
                ->retry(1, 250, null, false)
                ->patch($endpoint, $payload);

            if (! $response->successful()) {
                throw new RuntimeException('OSAS clinic update returned HTTP ' . $response->status() . '.');
            }

            $rows = $response->json();
            $confirmed = is_array($rows) && array_is_list($rows)
                && collect($rows)->contains(fn ($row): bool => is_array($row)
                    && ($row['clinic_request_code'] ?? null) === $record->clinic_request_code
                    && ($row['custodian_status'] ?? null) === $record->local_status);
            if (! $confirmed) {
                throw new RuntimeException('OSAS did not confirm the clinic request update.');
            }

            ForwardedClinicRequest::query()->whereKey($record->id)->update([
                'osas_sync_status' => 'synced',
                'osas_synced_at' => now(),
                'osas_sync_error' => null,
                'updated_at' => now(),
            ]);

            return 'synced';
        } catch (Throwable $exception) {
            $message = $exception instanceof ConnectionException
                ? 'Could not reach the OSAS clinic requests API.'
                : $exception->getMessage();

            ForwardedClinicRequest::query()->whereKey($record->id)->update([
                'osas_sync_status' => 'failed',
                'osas_sync_error' => mb_substr($message, 0, 1000),
                'updated_at' => now(),
            ]);
            Log::warning('PCMS clinic decision could not be synchronized to OSAS.', [
                'clinic_request_code' => $record->clinic_request_code,
                'error' => $message,
            ]);

            throw new RuntimeException($message, 0, $exception);
        }
    }

    public function retryOnePendingDecision(): ?string
    {
        $now = now();
        $pending = ForwardedClinicRequest::query()
            ->whereNotNull('local_status')
            ->where(function ($query) use ($now): void {
                $query->whereIn('osas_sync_status', ['pending', 'failed'])
                    ->where(function ($attempt) use ($now): void {
                        $attempt->whereNull('osas_sync_attempted_at')
                            ->orWhere('osas_sync_attempted_at', '<=', $now->copy()->subMinute());
                    })
                    ->orWhere(function ($stale) use ($now): void {
                        $stale->where('osas_sync_status', 'sending')
                            ->where('osas_sync_attempted_at', '<=', $now->copy()->subMinutes(5));
                    });
            })
            ->orderBy('local_action_at')
            ->first();

        if ($pending) {
            try {
                return $this->syncDecision($pending);
            } catch (Throwable) {
                return 'failed';
            }
        }

        return ForwardedClinicRequest::query()
            ->whereNotNull('local_status')
            ->whereIn('osas_sync_status', ['pending', 'failed', 'sending'])
            ->orderBy('local_action_at')
            ->value('osas_sync_status');
    }
}
