<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class DonationHandoverReport extends Model
{
    protected $fillable = [
        'source_system',
        'external_campaign_id',
        'report_reference',
        'campaign_name',
        'campaign_ended_at',
        'submission_type',
        'campaign_report_key',
        'payload_hash',
        'status',
        'tracking_sync_status',
        'tracking_sync_attempts',
        'tracking_last_attempt_at',
        'tracking_synced_at',
        'tracking_sync_error',
    ];

    protected $casts = [
        'campaign_ended_at' => 'date',
        'tracking_last_attempt_at' => 'datetime',
        'tracking_synced_at' => 'datetime',
    ];

    public function items(): HasMany
    {
        return $this->hasMany(DonationHandoverItem::class, 'report_id');
    }
}
