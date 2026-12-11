<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('asset_assignments', function (Blueprint $table): void {
            $table->index(['asset_id', 'status'], 'asset_assignments_asset_status_idx');
        });

        Schema::table('damage_reports', function (Blueprint $table): void {
            $table->index(['asset_id', 'status'], 'damage_reports_asset_status_idx');
        });

        Schema::table('maintenance_records', function (Blueprint $table): void {
            $table->index(['asset_id', 'status'], 'maintenance_records_asset_status_idx');
            $table->index(['status', 'completed_at', 'asset_id'], 'maintenance_records_completed_asset_idx');
        });

        Schema::table('purchase_requests', function (Blueprint $table): void {
            $table->index(['status', 'created_at'], 'purchase_requests_status_created_idx');
        });

        Schema::table('stock_movements', function (Blueprint $table): void {
            $table->index(['supply_id', 'movement_type'], 'stock_movements_supply_type_idx');
        });

        Schema::table('audit_scans', function (Blueprint $table): void {
            $table->index(['audit_id', 'result'], 'audit_scans_audit_result_idx');
        });

        Schema::table('anomaly_alerts', function (Blueprint $table): void {
            $table->index(['status', 'created_at'], 'anomaly_alerts_status_created_idx');
        });
    }

    public function down(): void
    {
        Schema::table('asset_assignments', function (Blueprint $table): void {
            $table->dropIndex('asset_assignments_asset_status_idx');
        });

        Schema::table('damage_reports', function (Blueprint $table): void {
            $table->dropIndex('damage_reports_asset_status_idx');
        });

        Schema::table('maintenance_records', function (Blueprint $table): void {
            $table->dropIndex('maintenance_records_completed_asset_idx');
            $table->dropIndex('maintenance_records_asset_status_idx');
        });

        Schema::table('purchase_requests', function (Blueprint $table): void {
            $table->dropIndex('purchase_requests_status_created_idx');
        });

        Schema::table('stock_movements', function (Blueprint $table): void {
            $table->dropIndex('stock_movements_supply_type_idx');
        });

        Schema::table('audit_scans', function (Blueprint $table): void {
            $table->dropIndex('audit_scans_audit_result_idx');
        });

        Schema::table('anomaly_alerts', function (Blueprint $table): void {
            $table->dropIndex('anomaly_alerts_status_created_idx');
        });
    }
};
