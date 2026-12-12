<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('forwarded_clinic_requests', function (Blueprint $table) {
            $table->id();
            $table->string('clinic_request_code', 100)->unique();
            $table->string('item_name', 180)->nullable();
            $table->string('campus_id', 100)->nullable();
            $table->string('campus_name', 180)->nullable();
            $table->string('urgency', 40)->nullable();
            $table->timestamp('forwarded_at')->nullable();
            $table->string('source_status', 40)->default('Forwarded')->index();
            $table->json('feed_data');
            $table->string('local_status', 40)->nullable()->index();
            $table->timestamp('local_action_at')->nullable();
            $table->string('local_action_by', 180)->nullable();
            $table->text('local_remarks')->nullable();
            $table->timestamps();
            $table->index(['campus_id', 'source_status']);
            $table->index('forwarded_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('forwarded_clinic_requests');
    }
};
