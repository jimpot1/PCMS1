<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('forwarded_clinic_requests', function (Blueprint $table): void {
            $table->string('osas_sync_status', 20)->nullable()->index();
            $table->timestamp('osas_sync_attempted_at')->nullable();
            $table->timestamp('osas_synced_at')->nullable();
            $table->text('osas_sync_error')->nullable();
        });

        DB::table('forwarded_clinic_requests')
            ->whereNotNull('local_status')
            ->update(['osas_sync_status' => 'pending']);
    }

    public function down(): void
    {
        Schema::table('forwarded_clinic_requests', function (Blueprint $table): void {
            $table->dropIndex(['osas_sync_status']);
            $table->dropColumn([
                'osas_sync_status',
                'osas_sync_attempted_at',
                'osas_synced_at',
                'osas_sync_error',
            ]);
        });
    }
};
