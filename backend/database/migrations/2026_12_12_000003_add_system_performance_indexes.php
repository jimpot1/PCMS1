<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $this->addIndex('purchase_requests', ['status', 'current_stage', 'request_type', 'created_at'], 'purchase_requests_workflow_perf_idx');
        $this->addIndex('purchase_requests', ['requested_by', 'status', 'created_at'], 'purchase_requests_requester_perf_idx');
        $this->addIndex('asset_assignments', ['status', 'due_date', 'created_at'], 'asset_assignments_status_due_perf_idx');
        $this->addIndex('asset_assignments', ['asset_id', 'status', 'created_at'], 'asset_assignments_asset_status_perf_idx');
        $this->addIndex('assets', ['department_id', 'status', 'created_at'], 'assets_department_status_perf_idx');
        $this->addIndex('supplies', ['department_id', 'stock', 'created_at'], 'supplies_department_stock_perf_idx');
        $this->addIndex('stock_movements', ['created_at', 'movement_type'], 'stock_movements_created_type_perf_idx');
        $this->addIndex('activity_logs', ['action', 'created_at'], 'activity_logs_action_created_perf_idx');
        $this->addIndex('anomaly_alerts', ['status', 'priority', 'source_type', 'created_at'], 'anomaly_alerts_status_priority_perf_idx');
        $this->addIndex('asset_units', ['asset_id', 'status', 'created_at'], 'asset_units_asset_status_perf_idx');
        $this->addIndex('maintenance_records', ['asset_id', 'status', 'scheduled_at'], 'maintenance_asset_status_schedule_perf_idx');
        $this->addIndex('damage_reports', ['asset_id', 'status', 'created_at'], 'damage_reports_asset_status_perf_idx');
        $this->addIndex('gate_passes', ['status', 'created_at'], 'gate_passes_status_created_perf_idx');
        $this->addIndex('transfer_notifications', ['recipient_id', 'recipient_role', 'created_at'], 'transfer_notifications_recipient_perf_idx');
    }

    public function down(): void
    {
        $this->dropIndex('purchase_requests', 'purchase_requests_workflow_perf_idx');
        $this->dropIndex('purchase_requests', 'purchase_requests_requester_perf_idx');
        $this->dropIndex('asset_assignments', 'asset_assignments_status_due_perf_idx');
        $this->dropIndex('asset_assignments', 'asset_assignments_asset_status_perf_idx');
        $this->dropIndex('assets', 'assets_department_status_perf_idx');
        $this->dropIndex('supplies', 'supplies_department_stock_perf_idx');
        $this->dropIndex('stock_movements', 'stock_movements_created_type_perf_idx');
        $this->dropIndex('activity_logs', 'activity_logs_action_created_perf_idx');
        $this->dropIndex('anomaly_alerts', 'anomaly_alerts_status_priority_perf_idx');
        $this->dropIndex('asset_units', 'asset_units_asset_status_perf_idx');
        $this->dropIndex('maintenance_records', 'maintenance_asset_status_schedule_perf_idx');
        $this->dropIndex('damage_reports', 'damage_reports_asset_status_perf_idx');
        $this->dropIndex('gate_passes', 'gate_passes_status_created_perf_idx');
        $this->dropIndex('transfer_notifications', 'transfer_notifications_recipient_perf_idx');
    }

    private function addIndex(string $table, array $columns, string $name): void
    {
        if (! Schema::hasTable($table) || ! $this->allColumnsExist($table, $columns)) {
            return;
        }

        if (method_exists(Schema::class, 'hasIndex') && Schema::hasIndex($table, $name)) {
            return;
        }

        Schema::table($table, function (Blueprint $tableDefinition) use ($columns, $name): void {
            $tableDefinition->index($columns, $name);
        });
    }

    private function dropIndex(string $table, string $name): void
    {
        if (! Schema::hasTable($table)) {
            return;
        }

        if (method_exists(Schema::class, 'hasIndex') && Schema::hasIndex($table, $name)) {
            Schema::table($table, fn (Blueprint $tableDefinition) => $tableDefinition->dropIndex($name));
        }
    }

    private function allColumnsExist(string $table, array $columns): bool
    {
        foreach ($columns as $column) {
            if (! Schema::hasColumn($table, $column)) {
                return false;
            }
        }
        return true;
    }
};
