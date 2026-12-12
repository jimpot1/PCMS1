<?php

namespace App\Http\Controllers;

use App\Models\Asset;
use App\Models\AssetAssignment;
use App\Models\AssetTransfer;
use App\Models\DamageReport;
use App\Models\GatePass;
use App\Models\MaintenanceRecord;
use App\Models\PhysicalAudit;
use App\Models\PurchaseRequest;
use App\Services\ActivityLogFormatter;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;

class DashboardController
{
    public function ppmoMetrics(): JsonResponse
    {
        $cacheKey = 'ppmo_metrics_dashboard:v2';
        $cached = Cache::get($cacheKey);
        if (is_array($cached)) {
            return response()->json($cached);
        }

        $today = now()->startOfDay();
        $returnWindowEnd = $today->copy()->addDays(7)->endOfDay();
        $activeAssignments = AssetAssignment::query()->where('status', 'active');

        $receivingQuery = PurchaseRequest::query()
            ->with('department')
            ->where('request_type', 'purchase_order')
            ->where('status', 'approved')
            ->whereIn('current_stage', ['property_custodian', 'ppmo_staff'])
            ->where(function ($query) {
                $query->whereNull('procurement_status')
                    ->orWhereNotIn('procurement_status', ['ready_to_release', 'completed']);
            });

        $releaseActions = [
            'purchase_request_released',
            'supply_request_partially_released',
            'gate_pass_released',
        ];

        $recentOperationActions = [
            ...$releaseActions,
            'asset_returned',
            'gate_pass_returned',
            'po_stock_received',
            'po_qc_completed',
            'audit_completed',
            'anomaly_resolved',
        ];

        $activityStart = now()->subDays(6)->startOfDay();
        $returnActions = ['asset_returned', 'gate_pass_returned'];
        $receivingActions = ['po_stock_received', 'po_qc_completed'];
        $activityActionGroups = [
            'releases' => $releaseActions,
            'returns' => $returnActions,
            'receiving_qc' => $receivingActions,
        ];
        $activityActions = collect($activityActionGroups)->flatten()->all();
        $activityCounts = DB::table('activity_logs')
            ->whereIn('action', $activityActions)
            ->whereBetween('created_at', [$activityStart, now()->endOfDay()])
            ->selectRaw('DATE(created_at) as activity_date, action, COUNT(*) as total')
            ->groupBy('activity_date', 'action')
            ->get()
            ->reduce(function (array $counts, object $row) use ($activityActionGroups) {
                foreach ($activityActionGroups as $group => $actions) {
                    if (in_array($row->action, $actions, true)) {
                        $counts[$row->activity_date][$group] = ($counts[$row->activity_date][$group] ?? 0) + (int) $row->total;
                        break;
                    }
                }

                return $counts;
            }, []);

        $releaseActivity = collect(range(6, 0))
            ->map(function (int $daysAgo) use ($activityCounts) {
                $date = now()->subDays($daysAgo);
                $dateKey = $date->toDateString();
                $counts = $activityCounts[$dateKey] ?? [];

                return [
                    'date' => $dateKey,
                    'label' => $date->format('D'),
                    'releases' => $counts['releases'] ?? 0,
                    'returns' => $counts['returns'] ?? 0,
                    'receiving_qc' => $counts['receiving_qc'] ?? 0,
                ];
            })
            ->values();

        $recentOperations = DB::table('activity_logs')
            ->whereIn('action', $recentOperationActions)
            ->orderByDesc('created_at')
            ->limit(6)
            ->get(['id', 'action', 'payload', 'status', 'created_at'])
            ->map(function ($row) {
                $payload = json_decode($row->payload ?? '{}', true) ?: [];
                $status = match ($row->action) {
                    'supply_request_partially_released' => 'Partial release',
                    'po_qc_completed' => match ($payload['decision'] ?? null) {
                        'passed' => 'QC passed',
                        'failed' => 'QC failed',
                        'hold' => 'QC on hold',
                        default => 'QC completed',
                    },
                    'anomaly_resolved' => 'Resolved',
                    default => 'Completed',
                };

                return [
                    'id' => $row->id,
                    'action' => $row->action,
                    'text' => ActivityLogFormatter::format($row->action, $payload),
                    'status' => $status,
                    'time' => $row->created_at,
                ];
            })
            ->values();

        $receivingActions = (clone $receivingQuery)
            ->orderByDesc('updated_at')
            ->limit(5)
            ->get()
            ->map(fn (PurchaseRequest $purchaseRequest) => [
                'id' => $purchaseRequest->id,
                'request_number' => $purchaseRequest->request_number,
                'department' => $purchaseRequest->department?->name ?? $purchaseRequest->department_name ?? 'Unassigned',
                'procurement_status' => $purchaseRequest->procurement_status,
                'qc_status' => $purchaseRequest->qc_status,
                'updated_at' => $purchaseRequest->updated_at,
            ])
            ->values();

        $payload = [
            'returns_due' => (clone $activeAssignments)
                ->whereNotNull('due_date')
                ->whereBetween('due_date', [$today->toDateString(), $returnWindowEnd->toDateString()])
                ->count(),
            'overdue_returns' => (clone $activeAssignments)
                ->whereNotNull('due_date')
                ->whereDate('due_date', '<', $today->toDateString())
                ->count(),
            'receiving_action_count' => (clone $receivingQuery)->count(),
            'receiving_actions' => $receivingActions,
            'open_anomaly_alerts' => DB::table('anomaly_alerts')
                ->where('status', '!=', 'resolved')
                ->count(),
            'release_activity' => $releaseActivity,
            'recent_operations' => $recentOperations,
        ];

        Cache::put($cacheKey, $payload, 30);
        return response()->json($payload);
    }

    public function __invoke(Request $request): JsonResponse
    {
        $now = now();
        $monthStarts = collect(range(5, 0))
            ->map(fn (int $monthsAgo) => $now->copy()->subMonths($monthsAgo)->startOfMonth())
            ->values();
        $monthRanges = $monthStarts
            ->map(fn ($monthStart) => [$monthStart, $monthStart->copy()->endOfMonth()])
            ->all();
        [$monthlySelect, $monthlyBindings] = $this->monthlyCountSelect($monthRanges);

        $workflowCounts = DB::query()
            ->selectSub(
                PurchaseRequest::query()->where('status', 'pending')->selectRaw('COUNT(*)'),
                'pending_requests'
            )
            ->selectSub(
                AssetTransfer::query()->where('status', 'pending')->selectRaw('COUNT(*)'),
                'pending_transfers'
            )
            ->selectSub(
                GatePass::query()->where('status', 'pending')->selectRaw('COUNT(*)'),
                'pending_gate_passes'
            )
            ->selectSub(
                AssetAssignment::query()
                    ->where('created_at', '>=', $now->copy()->startOfMonth())
                    ->selectRaw('COUNT(*)'),
                'assigned_this_month'
            )
            ->first();

        $assetRows = Asset::query()
            ->select(['status', 'condition'])
            ->selectRaw(
                'COUNT(*) AS total, SUM(CASE WHEN created_at >= ? THEN 1 ELSE 0 END) AS created_this_month, '.$monthlySelect,
                [$now->copy()->startOfMonth(), ...$monthlyBindings]
            )
            ->groupBy('status', 'condition')
            ->get();

        $assetMetrics = [
            'total_assets' => 0,
            'total_assets_this_month' => 0,
            'available_assets' => 0,
            'assigned_assets' => 0,
            'damaged_assets' => 0,
            'under_maintenance' => 0,
        ];
        $statusCounts = [];
        $monthlyAssetCounts = array_fill(0, count($monthRanges), 0);

        foreach ($assetRows as $row) {
            $status = (string) $row->status;
            $total = (int) $row->total;
            $assetMetrics['total_assets'] += $total;
            $assetMetrics['total_assets_this_month'] += (int) $row->created_this_month;
            $statusCounts[$status] = ($statusCounts[$status] ?? 0) + $total;

            if ($status === 'available') {
                $assetMetrics['available_assets'] += $total;
            }
            if ($status === 'assigned') {
                $assetMetrics['assigned_assets'] += $total;
            }
            if ($status === 'maintenance') {
                $assetMetrics['under_maintenance'] += $total;
            }
            if ($row->condition === 'damaged') {
                $assetMetrics['damaged_assets'] += $total;
            }

            foreach ($monthlyAssetCounts as $index => $count) {
                $monthlyAssetCounts[$index] += (int) $row->{'month_'.$index};
            }
        }

        $damageStats = DamageReport::query()
            ->selectRaw(
                'SUM(CASE WHEN status IN (?, ?) THEN 1 ELSE 0 END) AS pending_damage_reports, '.$monthlySelect,
                ['submitted', 'in_progress', ...$monthlyBindings]
            )
            ->first();
        $maintenanceStats = MaintenanceRecord::query()
            ->selectRaw($monthlySelect, $monthlyBindings)
            ->first();
        $anomalyStats = DB::table('anomaly_alerts')
            ->selectRaw(
                'SUM(CASE WHEN status = ? THEN 1 ELSE 0 END) AS inventory_alerts, '.$monthlySelect,
                ['open', ...$monthlyBindings]
            )
            ->first();

        $upcomingAudit = PhysicalAudit::query()
            ->where('status', '!=', 'completed')
            ->where('scheduled_at', '>=', $now)
            ->orderBy('scheduled_at')
            ->select(['area', 'scheduled_at'])
            ->selectRaw('COUNT(*) OVER () AS upcoming_audits')
            ->first();

        $colors = [
            'assigned' => '#2563EB',
            'available' => '#10B981',
            'maintenance' => '#F59E0B',
            'damaged' => '#EF4444',
            'issued' => '#8B5CF6',
            'transferred' => '#0EA5E9',
            'disposed' => '#6B7280',
        ];
        $statusBreakdown = collect($statusCounts)
            ->map(fn (int $count, string $status) => [
                'name' => ucfirst($status),
                'value' => $count,
                'color' => $colors[$status] ?? '#94A3B8',
            ])
            ->values()
            ->all();
        $monthlyAnalytics = $monthStarts
            ->map(function ($monthStart, int $index) use ($monthlyAssetCounts, $maintenanceStats, $damageStats, $anomalyStats) {
                return [
                    'month' => $monthStart->format('M'),
                    'assets' => $monthlyAssetCounts[$index],
                    'repairs' => (int) ($maintenanceStats->{'month_'.$index} ?? 0)
                        + (int) ($damageStats->{'month_'.$index} ?? 0),
                    'anomalies' => (int) ($anomalyStats->{'month_'.$index} ?? 0),
                ];
            })
            ->all();

        return response()->json([
            'metrics' => [
                ...$assetMetrics,
                'assigned_this_month' => (int) $workflowCounts->assigned_this_month,
                'damaged_reports_pending' => (int) ($damageStats->pending_damage_reports ?? 0),
                'pending_requests' => (int) $workflowCounts->pending_requests,
                'pending_repairs' => (int) ($damageStats->pending_damage_reports ?? 0),
                'pending_transfers' => (int) $workflowCounts->pending_transfers,
                'pending_approvals' => (int) $workflowCounts->pending_requests
                    + (int) $workflowCounts->pending_transfers
                    + (int) $workflowCounts->pending_gate_passes,
                'upcoming_audits' => (int) ($upcomingAudit->upcoming_audits ?? 0),
                'next_audit_area' => $upcomingAudit->area ?? null,
                'inventory_alerts' => (int) ($anomalyStats->inventory_alerts ?? 0),
            ],
            'status_breakdown' => $statusBreakdown,
            'monthly_analytics' => $monthlyAnalytics,
            'recent_activities' => $this->recentActivities($request->user()->role),
            'anomaly_preview' => $this->anomalyPreview(),
        ]);
    }

    protected function monthlyCountSelect(array $monthRanges): array
    {
        $columns = [];
        $bindings = [];

        foreach ($monthRanges as $index => [$start, $end]) {
            $columns[] = "SUM(CASE WHEN created_at >= ? AND created_at <= ? THEN 1 ELSE 0 END) AS month_{$index}";
            $bindings[] = $start;
            $bindings[] = $end;
        }

        return [implode(', ', $columns), $bindings];
    }

    protected function recentActivities(string $viewerRole): array
    {
        $activityQuery = DB::table('activity_logs');
        if ($viewerRole !== 'System Administrator') {
            $activityQuery->whereNotIn('action', ['user_logged_in', 'user_logged_out']);
        }

        return $activityQuery
            ->orderByDesc('created_at')
            ->limit(8)
            ->get(['action', 'payload', 'created_at'])
            ->map(function ($row) {
                $payload = json_decode($row->payload ?? '{}', true) ?: [];

                return [
                    'text' => ActivityLogFormatter::format($row->action, $payload),
                    'time' => $row->created_at,
                ];
            })
            ->values()
            ->all();
    }

    protected function anomalyPreview(): array
    {
        return DB::table('anomaly_alerts')
            ->where('status', 'open')
            ->orderByDesc('created_at')
            ->limit(3)
            ->get(['id', 'source_type', 'reason', 'recommended_action', 'priority', 'risk_score'])
            ->map(fn ($row) => [
                'id' => $row->id,
                'title' => ucwords(str_replace('_', ' ', $row->source_type)),
                'reason' => $row->reason,
                'action' => $row->recommended_action,
                'priority' => ucfirst($row->priority),
                'riskScore' => (int) round($row->risk_score * 10),
            ])
            ->values()
            ->all();
    }
}
