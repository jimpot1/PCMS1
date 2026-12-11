<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class OsasSupplyIncidentReport extends Model
{
    protected $fillable = [
        'external_report_id',
        'location',
        'reported_by_reference',
        'reported_at',
        'payload_hash',
        'status',
        'completed_at',
        'callback_event_id',
        'callback_sync_status',
        'callback_sync_attempts',
        'callback_last_attempt_at',
        'callback_synced_at',
        'callback_sync_error',
    ];

    protected $casts = [
        'reported_at' => 'datetime',
        'completed_at' => 'datetime',
        'callback_last_attempt_at' => 'datetime',
        'callback_synced_at' => 'datetime',
    ];

    public function items(): HasMany
    {
        return $this->hasMany(OsasSupplyIncidentItem::class, 'report_id');
    }
}
