<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    public function export(Request $request, string $type)
    {
        $format = $request->input('format', 'json');
        $filters = $this->validatedFilters($request);

        return match ($type) {
            'audit-summary' => $this->auditSummary($format, $filters),
            'damage-summary' => $this->damageSummary($format, $filters),
            'anomaly-summary' => $this->anomalySummary($format, $filters),
            'assignment-summary' => $this->assignmentSummary($format, $filters),
            'transfer-summary' => $this->transferSummary($format, $filters),
            'asset-inventory-summary' => $this->assetInventorySummary($format, $filters),
            'supplies-inventory-summary' => $this->suppliesInventorySummary($format, $filters),
            'maintenance-summary' => $this->maintenanceSummary($format, $filters),
            default => response()->json(['message' => 'Report type not found.'], 404),
        };
    }

    public function analytics(Request $request): JsonResponse
    {
        $filters = $this->validatedFilters($request);
        $assets = $this->applyFilters(DB::table('assets'), $filters, 'assets.created_at', 'assets.department_id');
        $assetStatuses = (clone $assets)
            ->select('status', DB::raw('COUNT(*) as value'))
            ->groupBy('status')
            ->get();
        $colors = [
            'assigned' => '#2563EB',
            'available' => '#10B981',
            'maintenance' => '#F59E0B',
            'damaged' => '#EF4444',
            'issued' => '#8B5CF6',
            'transferred' => '#0EA5E9',
            'disposed' => '#6B7280',
        ];

        $requests = $this->applyFilters(DB::table('purchase_requests'), $filters, 'purchase_requests.created_at', 'purchase_requests.department_id')
            ->where('status', 'pending');
        $anomalies = $this->applyFilters(DB::table('anomaly_alerts'), $filters, 'anomaly_alerts.created_at');
        if (!empty($filters['department_id'])) {
            $anomalies->where(function ($query) use ($filters) {
                $query->where('anomaly_alerts.department_id', $filters['department_id'])
                    ->orWhere('anomaly_alerts.found_department_id', $filters['department_id']);
            });
        }

        $dateFrom = $filters['date_from'] ?? null;
        $dateTo = $filters['date_to'] ?? null;
        $seriesStart = $dateFrom
            ? \Illuminate\Support\Carbon::parse($dateFrom)->startOfMonth()
            : ($dateTo
                ? \Illuminate\Support\Carbon::parse($dateTo)->subMonths(5)->startOfMonth()
                : now()->subMonths(5)->startOfMonth());
        $seriesEnd = $dateTo
            ? \Illuminate\Support\Carbon::parse($dateTo)->endOfMonth()
            : now()->endOfMonth();
        $seriesFilters = $filters;
        $seriesFilters['date_from'] = max($seriesStart->toDateString(), $dateFrom ?? $seriesStart->toDateString());
        $seriesFilters['date_to'] = min($seriesEnd->toDateString(), $dateTo ?? $seriesEnd->toDateString());
        $monthlyAssets = $this->monthlyCounts(DB::table('assets'), 'assets.created_at', $seriesFilters, 'assets.department_id');
        $monthlyMaintenance = $this->monthlyCounts(
            DB::table('maintenance_records')
                ->leftJoin('assets', 'maintenance_records.asset_id', '=', 'assets.id'),
            'maintenance_records.created_at',
            $seriesFilters,
            'assets.department_id'
        );
        $monthlyDamage = $this->monthlyCounts(DB::table('damage_reports'), 'damage_reports.created_at', $seriesFilters, 'damage_reports.department_id');
        $anomalyMonthQuery = DB::table('anomaly_alerts');
        if (!empty($filters['department_id'])) {
            $anomalyMonthQuery->where(function ($query) use ($filters) {
                $query->where('anomaly_alerts.department_id', $filters['department_id'])
                    ->orWhere('anomaly_alerts.found_department_id', $filters['department_id']);
            });
        }
        $monthlyAnomalies = $this->monthlyCounts($anomalyMonthQuery, 'anomaly_alerts.created_at', $seriesFilters);

        $monthlyAnalytics = [];
        $month = $seriesStart->copy();
        while ($month <= $seriesEnd) {
            $key = $month->format('Y-m');
            $monthlyAnalytics[] = [
                'month' => $month->format('M Y'),
                'assets' => $monthlyAssets[$key] ?? 0,
                'repairs' => ($monthlyMaintenance[$key] ?? 0) + ($monthlyDamage[$key] ?? 0),
                'anomalies' => $monthlyAnomalies[$key] ?? 0,
            ];
            $month->addMonth();
        }
        $assetStatusCounts = $assetStatuses->pluck('value', 'status');

        return response()->json([
            'metrics' => [
                'total_assets' => (int) $assetStatusCounts->sum(),
                'available_assets' => (int) ($assetStatusCounts->get('available', 0)),
                'assigned_assets' => (int) ($assetStatusCounts->get('assigned', 0)),
                'pending_requests' => (clone $requests)->count(),
                'inventory_alerts' => (clone $anomalies)->where('status', '!=', 'resolved')->count(),
            ],
            'status_breakdown' => $assetStatuses->map(fn ($row) => [
                'name' => ucfirst($row->status),
                'value' => (int) $row->value,
                'color' => $colors[$row->status] ?? '#94A3B8',
            ])->values(),
            'monthly_analytics' => $monthlyAnalytics,
        ]);
    }

    private function auditSummary(string $format, array $filters)
    {
        $audits = $this->applyFilters(
            DB::table('physical_audits')->leftJoin('departments', 'physical_audits.department_id', '=', 'departments.id'),
            $filters,
            'physical_audits.scheduled_at',
            'physical_audits.department_id'
        )
            ->select('physical_audits.id', 'physical_audits.audit_number', 'physical_audits.area', 'physical_audits.scheduled_at', 'physical_audits.status', 'physical_audits.created_at', 'departments.name as department')
            ->get();
        $auditIds = $audits->pluck('id');
        $scanCounts = $auditIds->isEmpty()
            ? collect()
            : DB::table('audit_scans')
                ->whereIn('audit_id', $auditIds)
                ->select('audit_id')
                ->selectRaw(
                    'COUNT(*) AS total_scans, '
                        . 'SUM(CASE WHEN result = ? THEN 1 ELSE 0 END) AS verified, '
                        . 'SUM(CASE WHEN result = ? THEN 1 ELSE 0 END) AS missing, '
                        . 'SUM(CASE WHEN result = ? THEN 1 ELSE 0 END) AS wrong_department',
                    ['verified', 'missing', 'wrong_department']
                )
                ->groupBy('audit_id')
                ->get()
                ->keyBy('audit_id');

        $auditDetails = [];
        foreach ($audits as $audit) {
            $scans = $scanCounts->get($audit->id);

            $auditDetails[] = [
                'audit_number' => $audit->audit_number,
                'area' => $audit->area,
                'department' => $audit->department,
                'status' => $audit->status,
                'verified' => (int) ($scans->verified ?? 0),
                'missing' => (int) ($scans->missing ?? 0),
                'wrong_department' => (int) ($scans->wrong_department ?? 0),
                'total_scans' => (int) ($scans->total_scans ?? 0),
                'scheduled_at' => $audit->scheduled_at,
                'created_at' => $audit->created_at,
            ];
        }

        $data = [
            'report_type' => 'Audit Summary',
            'generated_at' => now()->toIso8601String(),
            'total_audits' => count($auditDetails),
            'audits' => $auditDetails,
        ];

        if ($format === 'pdf') {
            return $this->generatePdf($data, 'audit-summary');
        }

        return response()->json($data);
    }

    private function damageSummary(string $format, array $filters)
    {
        $reports = $this->applyFilters(DB::table('damage_reports')
            ->leftJoin('assets', 'damage_reports.asset_id', '=', 'assets.id')
            ->leftJoin('asset_units', 'damage_reports.asset_unit_id', '=', 'asset_units.id')
            ->leftJoin('departments', 'damage_reports.department_id', '=', 'departments.id'),
            $filters,
            'damage_reports.incident_date',
            'damage_reports.department_id'
        )
            ->select(
                'damage_reports.id',
                'assets.name as asset_name',
                'assets.property_number',
                'asset_units.unit_code',
                'departments.name as department_name',
                'damage_reports.incident_type',
                'damage_reports.incident_date',
                'damage_reports.severity',
                'damage_reports.description',
                'damage_reports.status',
                'damage_reports.assessment_notes',
                'damage_reports.disposal_reference',
                'damage_reports.assessed_at',
                'damage_reports.resolved_at',
                'damage_reports.created_at',
            )
            ->orderByDesc('damage_reports.created_at')
            ->get();

        $byStatus = $reports->groupBy('status')->map(fn ($items) => $items->count());
        $bySeverity = $reports->groupBy('severity')->map(fn ($items) => $items->count());

        $data = [
            'report_type' => 'Damage Report Summary',
            'generated_at' => now()->toIso8601String(),
            'total_reports' => $reports->count(),
            'by_status' => $byStatus->toArray(),
            'by_severity' => $bySeverity->toArray(),
            'reports' => $reports->toArray(),
        ];

        if ($format === 'pdf') {
            return $this->generatePdf($data, 'damage-summary');
        }

        return response()->json($data);
    }

    private function anomalySummary(string $format, array $filters)
    {
        $alertsQuery = $this->applyFilters(DB::table('anomaly_alerts'), $filters, 'anomaly_alerts.created_at');
        if (!empty($filters['department_id'])) {
            $alertsQuery->where(function ($query) use ($filters) {
                $query->where('anomaly_alerts.department_id', $filters['department_id'])
                    ->orWhere('anomaly_alerts.found_department_id', $filters['department_id']);
            });
        }
        $alerts = $alertsQuery
            ->select('id', 'source_type', 'priority', 'status', 'created_at', 'updated_at', 'reason')
            ->get();

        $byType = $alerts->groupBy('source_type')->map(fn ($items) => $items->count());
        $byStatus = $alerts->groupBy('status')->map(fn ($items) => $items->count());
        $byPriority = $alerts->groupBy('priority')->map(fn ($items) => $items->count());

        // Calculate resolution time for resolved anomalies
        $resolvedAnomaliesQuery = $this->applyFilters(DB::table('anomaly_alerts'), $filters, 'anomaly_alerts.created_at');
        if (!empty($filters['department_id'])) {
            $resolvedAnomaliesQuery->where(function ($query) use ($filters) {
                $query->where('anomaly_alerts.department_id', $filters['department_id'])
                    ->orWhere('anomaly_alerts.found_department_id', $filters['department_id']);
            });
        }
        $resolvedAnomalies = $resolvedAnomaliesQuery
            ->where('status', 'resolved')
            ->select('created_at', 'updated_at')
            ->get();

        $avgResolutionTime = $resolvedAnomalies->count() > 0
            ? $resolvedAnomalies->map(fn ($a) => strtotime($a->updated_at) - strtotime($a->created_at))->avg() / 3600
            : 0;

        $data = [
            'report_type' => 'Anomaly Summary',
            'generated_at' => now()->toIso8601String(),
            'total_anomalies' => $alerts->count(),
            'by_type' => $byType->toArray(),
            'by_status' => $byStatus->toArray(),
            'by_priority' => $byPriority->toArray(),
            'avg_resolution_time_hours' => round($avgResolutionTime, 2),
            'anomalies' => $alerts->toArray(),
        ];

        if ($format === 'pdf') {
            return $this->generatePdf($data, 'anomaly-summary');
        }

        return response()->json($data);
    }

    private function assignmentSummary(string $format, array $filters)
    {
        $assignments = $this->applyFilters(DB::table('asset_assignments'), $filters, 'asset_assignments.assigned_at', 'asset_assignments.department_id')
            ->select('id', 'asset_id', 'assigned_to', 'department_id', 'assigned_at', 'due_date', 'returned_at', 'status', 'created_at')
            ->get();

        $byStatus = $assignments->groupBy('status')->map(fn ($items) => $items->count());

        $overdue = $assignments
            ->where('status', 'active')
            ->filter(fn ($a) => $a->due_date && strtotime($a->due_date) < strtotime(now()->toDateString()))
            ->count();

        $data = [
            'report_type' => 'Asset Assignment Summary',
            'generated_at' => now()->toIso8601String(),
            'total_assignments' => $assignments->count(),
            'by_status' => $byStatus->toArray(),
            'overdue' => $overdue,
            'assignments' => $assignments->toArray(),
        ];

        if ($format === 'pdf') {
            return $this->generatePdf($data, 'assignment-summary');
        }

        return response()->json($data);
    }

    private function transferSummary(string $format, array $filters)
    {
        $transfersQuery = $this->applyFilters(DB::table('asset_transfers'), $filters, 'asset_transfers.created_at');
        if (!empty($filters['department_id'])) {
            $transfersQuery->where(function ($query) use ($filters) {
                $query->where('asset_transfers.from_department_id', $filters['department_id'])
                    ->orWhere('asset_transfers.to_department_id', $filters['department_id']);
            });
        }
        $transfers = $transfersQuery
            ->select('id', 'transfer_number', 'asset_id', 'from_department_id', 'to_department_id', 'status', 'created_at', 'updated_at')
            ->get();

        $byStatus = $transfers->groupBy('status')->map(fn ($items) => $items->count());
        $byToDepartment = $transfers->groupBy('to_department_id')->map(fn ($items) => $items->count());

        $approvedTransfers = $transfers->where('status', 'approved');
        $avgApprovalTimeHours = $approvedTransfers->count() > 0
            ? $approvedTransfers->map(fn ($t) => strtotime($t->updated_at) - strtotime($t->created_at))->avg() / 3600
            : 0;

        $data = [
            'report_type' => 'Asset Transfer Summary',
            'generated_at' => now()->toIso8601String(),
            'total_transfers' => $transfers->count(),
            'by_status' => $byStatus->toArray(),
            'by_to_department' => $byToDepartment->toArray(),
            'avg_approval_time_hours' => round($avgApprovalTimeHours, 2),
            'transfers' => $transfers->toArray(),
        ];

        if ($format === 'pdf') {
            return $this->generatePdf($data, 'transfer-summary');
        }

        return response()->json($data);
    }

    private function assetInventorySummary(string $format, array $filters)
    {
        $assets = $this->applyFilters(DB::table('assets')->leftJoin('departments', 'assets.department_id', '=', 'departments.id'), $filters, 'assets.created_at', 'assets.department_id')
            ->select('assets.property_number', 'assets.name', 'assets.status', 'assets.condition', 'assets.quantity', 'departments.name as department')
            ->orderBy('assets.name')->get();
        return response()->json(['report_type' => 'Asset Inventory Summary', 'generated_at' => now()->toIso8601String(), 'total_assets' => $assets->count(), 'by_status' => $assets->groupBy('status')->map->count()->toArray(), 'assets' => $assets->toArray()]);
    }

    private function suppliesInventorySummary(string $format, array $filters)
    {
        $supplies = $this->applyFilters(DB::table('supplies')->leftJoin('departments', 'supplies.department_id', '=', 'departments.id'), $filters, 'supplies.created_at', 'supplies.department_id')
            ->select('supplies.sku', 'supplies.name', 'supplies.stock', 'supplies.minimum_stock', 'supplies.unit', 'supplies.unit_price', 'departments.name as department')
            ->orderBy('supplies.name')->get();
        return response()->json(['report_type' => 'Supplies Inventory Summary', 'generated_at' => now()->toIso8601String(), 'total_supplies' => $supplies->count(), 'low_stock' => $supplies->filter(fn ($s) => $s->stock <= $s->minimum_stock)->count(), 'supplies' => $supplies->toArray()]);
    }

    private function maintenanceSummary(string $format, array $filters)
    {
        $records = $this->applyFilters(DB::table('maintenance_records')->leftJoin('assets', 'maintenance_records.asset_id', '=', 'assets.id'), $filters, 'maintenance_records.scheduled_at', 'assets.department_id')
            ->select('maintenance_records.id', 'assets.name as asset', 'maintenance_records.type', 'maintenance_records.priority', 'maintenance_records.status', 'maintenance_records.scheduled_at', 'maintenance_records.completed_at', 'maintenance_records.cost')
            ->orderByDesc('maintenance_records.created_at')->get();
        return response()->json(['report_type' => 'Maintenance Summary', 'generated_at' => now()->toIso8601String(), 'total_records' => $records->count(), 'by_status' => $records->groupBy('status')->map->count()->toArray(), 'maintenance_records' => $records->toArray()]);
    }

    private function validatedFilters(Request $request): array
    {
        return $request->validate([
            'department_id' => ['nullable', 'integer', 'exists:departments,id'],
            'date_from' => ['nullable', 'date'],
            'date_to' => ['nullable', 'date', 'after_or_equal:date_from'],
        ]);
    }

    private function applyFilters($query, array $filters, string $dateColumn, ?string $departmentColumn = null)
    {
        if ($departmentColumn && !empty($filters['department_id'])) {
            $query->where($departmentColumn, $filters['department_id']);
        }
        if (!empty($filters['date_from'])) {
            $query->whereDate($dateColumn, '>=', $filters['date_from']);
        }
        if (!empty($filters['date_to'])) {
            $query->whereDate($dateColumn, '<=', $filters['date_to']);
        }

        return $query;
    }

    private function monthlyCounts($query, string $dateColumn, array $filters, ?string $departmentColumn = null): array
    {
        $driver = DB::connection()->getDriverName();
        $monthExpression = match ($driver) {
            'sqlite' => "strftime('%Y-%m', {$dateColumn})",
            'pgsql' => "TO_CHAR({$dateColumn}, 'YYYY-MM')",
            default => "DATE_FORMAT({$dateColumn}, '%Y-%m')",
        };

        return $this->applyFilters($query, $filters, $dateColumn, $departmentColumn)
            ->whereNotNull($dateColumn)
            ->selectRaw("{$monthExpression} as report_month, COUNT(*) as total")
            ->groupBy('report_month')
            ->pluck('total', 'report_month')
            ->map(fn ($total) => (int) $total)
            ->all();
    }

    private function generatePdf(array $data, string $filename)
    {
        // For now, return JSON with a message about PDF generation
        // In production, use a library like 'barryvdh/laravel-dompdf'
        return response()->json([
            'message' => 'PDF generation not implemented yet. Data provided in JSON format.',
            'data' => $data,
            'pdf_url' => null,
        ]);
    }
}
