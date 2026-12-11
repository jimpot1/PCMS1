<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('osas_supply_incident_reports', function (Blueprint $table) {
            $table->id();
            $table->string('external_report_id', 100)->unique();
            $table->string('location', 180)->nullable();
            $table->string('reported_by_reference', 100)->nullable();
            $table->timestamp('reported_at')->nullable();
            $table->char('payload_hash', 64);
            $table->string('status', 24)->default('pending_review')->index();
            $table->timestamp('completed_at')->nullable();
            $table->uuid('callback_event_id')->nullable()->unique();
            $table->string('callback_sync_status', 24)->default('not_configured')->index();
            $table->unsignedInteger('callback_sync_attempts')->default(0);
            $table->timestamp('callback_last_attempt_at')->nullable();
            $table->timestamp('callback_synced_at')->nullable();
            $table->text('callback_sync_error')->nullable();
            $table->timestamps();
        });

        Schema::create('osas_supply_incident_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('report_id')->constrained('osas_supply_incident_reports')->cascadeOnDelete();
            $table->string('source_item_id', 100);
            $table->string('source_sku', 80)->nullable();
            $table->string('item_name', 180);
            $table->unsignedInteger('quantity');
            $table->string('unit', 40);
            $table->string('incident_type', 24);
            $table->date('incident_date')->nullable();
            $table->text('description')->nullable();
            $table->foreignId('supply_id')->nullable()->constrained('supplies')->nullOnDelete();
            $table->string('status', 24)->default('pending_review')->index();
            $table->unsignedInteger('approved_quantity')->default(0);
            $table->unsignedInteger('pcms_stock_after')->nullable();
            $table->text('review_notes')->nullable();
            $table->foreignUuid('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('reviewed_at')->nullable();
            $table->foreignId('stock_movement_id')->nullable()->constrained('stock_movements')->nullOnDelete();
            $table->timestamps();

            $table->unique(['report_id', 'source_item_id']);
            $table->index(['incident_type', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('osas_supply_incident_items');
        Schema::dropIfExists('osas_supply_incident_reports');
    }
};
