<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('donation_handover_reports', function (Blueprint $table) {
            $table->dropUnique(['source_system', 'external_campaign_id']);
            $table->date('campaign_ended_at')->nullable()->change();
            $table->string('submission_type', 24)->default('campaign_report');
            $table->string('campaign_report_key', 80)->nullable();
        });
        DB::table('donation_handover_reports')
            ->where('submission_type', 'campaign_report')
            ->update(['campaign_report_key' => DB::raw('external_campaign_id')]);
        Schema::table('donation_handover_reports', function (Blueprint $table) {
            $table->unique(['source_system', 'campaign_report_key']);
        });
    }

    public function down(): void
    {
        Schema::table('donation_handover_reports', function (Blueprint $table) {
            $table->dropUnique(['source_system', 'campaign_report_key']);
            $table->dropColumn(['submission_type', 'campaign_report_key']);
            $table->date('campaign_ended_at')->nullable(false)->change();
            $table->unique(['source_system', 'external_campaign_id']);
        });
    }
};
