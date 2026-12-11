<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('donation_handover_reports', function (Blueprint $table) {
            $table->string('tracking_sync_status', 20)->default('not_synced')->index();
            $table->unsignedInteger('tracking_sync_attempts')->default(0);
            $table->timestamp('tracking_last_attempt_at')->nullable();
            $table->timestamp('tracking_synced_at')->nullable();
            $table->text('tracking_sync_error')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('donation_handover_reports', function (Blueprint $table) {
            $table->dropIndex(['tracking_sync_status']);
            $table->dropColumn([
                'tracking_sync_status',
                'tracking_sync_attempts',
                'tracking_last_attempt_at',
                'tracking_synced_at',
                'tracking_sync_error',
            ]);
        });
    }
};
