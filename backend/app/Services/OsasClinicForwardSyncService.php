<?php

namespace App\Services;

use Carbon\Carbon;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Throwable;

class OsasClinicForwardSyncService
{
    private const PAGE_SIZE = 500;

    public function sync(): void
    {
        if ((int) Cache::get('osas_clinic_sync_success_until', 0) > time()) {
            return;
        }

        if ((int) Cache::get('osas_clinic_sync_failure_until', 0) > time()) {
            throw new HttpException(
                502,
                'OSAS denied read access to clinic_custodian_forwards. Ask the OSAS team to authorize this backend role for the existing table.',
            );
        }

        $baseUrl = rtrim((string) config('services.osas_clinic_forwards.url'), '/');
        $serviceRoleKey = trim((string) config('services.osas_clinic_forwards.service_role_key'));

        if ($baseUrl === '' || $serviceRoleKey === '') {
            throw new HttpException(503, 'OSAS forwarded clinic requests are not configured on the backend.');
        }

        $endpoint = $baseUrl . '/rest/v1/clinic_custodian_forwards';
        $client = Http::acceptJson()
            ->withHeaders([
                'apikey' => $serviceRoleKey,
                'Authorization' => 'Bearer ' . $serviceRoleKey,
                'Content-Type' => 'application/json',
                'User-Agent' => 'PCMS-Backend/1.0',
            ])
            ->timeout(8);

        $offset = 0;
        do {
            try {
                $response = $client->get($endpoint, [
                    'order' => 'forwarded_at.desc',
                    'limit' => self::PAGE_SIZE,
                    'offset' => $offset,
                ]);
            } catch (ConnectionException $exception) {
                Log::error('OSAS clinic forwards could not be reached.', ['error' => $exception->getMessage()]);
                throw new HttpException(502, 'Could not reach the OSAS forwarded clinic requests API.', $exception);
            }

            if (! $response->successful()) {
                Log::error('OSAS clinic forwards API returned an unsuccessful response.', [
                    'status' => $response->status(),
                    'code' => $response->json('code'),
                ]);
                if ($response->status() === 403 && $response->json('code') === '42501') {
                    Cache::put('osas_clinic_sync_failure_until', time() + 60, 60);
                    throw new HttpException(
                        502,
                        'OSAS denied read access to clinic_custodian_forwards. Ask the OSAS team to authorize this backend role for the existing table.',
                    );
                }
                throw new HttpException(502, 'OSAS forwarded clinic requests could not be synchronized (HTTP ' . $response->status() . ').');
            }

            $rows = $response->json();
            if (! is_array($rows) || ! array_is_list($rows)) {
                throw new HttpException(502, 'OSAS returned an invalid forwarded clinic requests response.');
            }
            $this->upsertFeedRows($rows);
            $offset += self::PAGE_SIZE;
        } while (count($rows) === self::PAGE_SIZE);

        Cache::forget('osas_clinic_sync_failure_until');
        Cache::put('osas_clinic_sync_success_until', time() + 45, 45);
    }

    private function upsertFeedRows(array $rows): void
    {
        if ($rows === []) {
            return;
        }

        $now = now();
        $values = [];
        foreach ($rows as $row) {
            if (! is_array($row) || ! is_string($row['clinic_request_code'] ?? null) || trim($row['clinic_request_code']) === '') {
                throw new HttpException(502, 'OSAS returned a forwarded clinic request without a request code.');
            }

            $code = trim($row['clinic_request_code']);
            if (mb_strlen($code) > 100) {
                throw new HttpException(502, 'OSAS returned a forwarded clinic request with an invalid request code.');
            }

            $forwardedAt = null;
            if (isset($row['forwarded_at']) && $row['forwarded_at'] !== '') {
                try {
                    $forwardedAt = Carbon::parse($row['forwarded_at'])->toDateTimeString();
                } catch (Throwable $exception) {
                    throw new HttpException(502, 'OSAS returned an invalid forwarded timestamp.', $exception);
                }
            }

            $values[] = [
                'clinic_request_code' => $code,
                'item_name' => isset($row['item_name']) ? mb_substr((string) $row['item_name'], 0, 180) : null,
                'campus_id' => isset($row['campus_id']) ? mb_substr((string) $row['campus_id'], 0, 100) : null,
                'campus_name' => isset($row['campus_name']) ? mb_substr((string) $row['campus_name'], 0, 180) : null,
                'urgency' => isset($row['urgency']) ? mb_substr((string) $row['urgency'], 0, 40) : null,
                'forwarded_at' => $forwardedAt,
                'source_status' => isset($row['custodian_status']) ? mb_substr((string) $row['custodian_status'], 0, 40) : 'Forwarded',
                'feed_data' => json_encode($row, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR),
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }

        DB::table('forwarded_clinic_requests')->upsert(
            $values,
            ['clinic_request_code'],
            ['item_name', 'campus_id', 'campus_name', 'urgency', 'forwarded_at', 'source_status', 'feed_data', 'updated_at'],
        );
    }
}
