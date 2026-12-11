<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DonationHandoverItem extends Model
{
    protected $fillable = [
        'report_id',
        'source_item_reference',
        'donation_type',
        'item_name',
        'quantity',
        'item_data',
        'status',
        'review_notes',
        'reviewed_by',
        'reviewed_at',
        'asset_id',
        'supply_id',
    ];

    protected $casts = [
        'item_data' => 'array',
        'reviewed_at' => 'datetime',
    ];

    public function report(): BelongsTo
    {
        return $this->belongsTo(DonationHandoverReport::class, 'report_id');
    }

    public function asset(): BelongsTo
    {
        return $this->belongsTo(Asset::class);
    }

    public function supply(): BelongsTo
    {
        return $this->belongsTo(Supply::class);
    }
}
