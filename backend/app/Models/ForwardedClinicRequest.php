<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ForwardedClinicRequest extends Model
{
    protected $fillable = [
        'clinic_request_code',
        'item_name',
        'campus_id',
        'campus_name',
        'urgency',
        'forwarded_at',
        'source_status',
        'feed_data',
        'local_status',
        'local_action_at',
        'local_action_by',
        'local_remarks',
        'osas_sync_status',
        'osas_sync_attempted_at',
        'osas_synced_at',
        'osas_sync_error',
    ];

    protected $casts = [
        'feed_data' => 'array',
        'forwarded_at' => 'datetime',
        'local_action_at' => 'datetime',
        'osas_sync_attempted_at' => 'datetime',
        'osas_synced_at' => 'datetime',
    ];
}
