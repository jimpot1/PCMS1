<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('donation_handover_reports', function (Blueprint $table) {
            $table->id();
            $table->string('source_system', 80);
            $table->string('external_campaign_id', 80);
            $table->string('report_reference', 80)->unique();
            $table->string('campaign_name', 180);
            $table->date('campaign_ended_at');
            $table->char('payload_hash', 64);
            $table->string('status', 30)->default('pending_review')->index();
            $table->timestamps();

            $table->unique(['source_system', 'external_campaign_id']);
        });

        Schema::create('donation_handover_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('report_id')->constrained('donation_handover_reports')->cascadeOnDelete();
            $table->string('source_item_reference', 80);
            $table->string('donation_type', 12);
            $table->string('item_name', 180);
            $table->unsignedInteger('quantity');
            $table->json('item_data')->nullable();
            $table->string('status', 24)->default('pending_review')->index();
            $table->text('review_notes')->nullable();
            $table->foreignUuid('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('reviewed_at')->nullable();
            $table->foreignId('asset_id')->nullable()->constrained('assets')->nullOnDelete();
            $table->foreignId('supply_id')->nullable()->constrained('supplies')->nullOnDelete();
            $table->timestamps();

            $table->unique(['report_id', 'source_item_reference']);
            $table->index(['donation_type', 'status']);
        });

        Schema::create('donation_handover_item_reads', function (Blueprint $table) {
            $table->id();
            $table->foreignId('donation_handover_item_id')->constrained('donation_handover_items')->cascadeOnDelete();
            $table->foreignUuid('user_id')->constrained('users')->cascadeOnDelete();
            $table->timestamp('read_at');
            $table->timestamps();

            $table->unique(['donation_handover_item_id', 'user_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('donation_handover_item_reads');
        Schema::dropIfExists('donation_handover_items');
        Schema::dropIfExists('donation_handover_reports');
    }
};
