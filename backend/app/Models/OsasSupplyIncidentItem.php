<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OsasSupplyIncidentItem extends Model
{
    protected $fillable = [
        'report_id',
        'source_item_id',
        'source_sku',
        'item_name',
        'quantity',
        'unit',
        'incident_type',
        'incident_date',
        'description',
        'supply_id',
        'status',
        'approved_quantity',
        'pcms_stock_after',
        'review_notes',
        'reviewed_by',
        'reviewed_at',
        'stock_movement_id',
    ];

    protected $casts = [
        'incident_date' => 'date',
        'reviewed_at' => 'datetime',
    ];

    public function report(): BelongsTo
    {
        return $this->belongsTo(OsasSupplyIncidentReport::class, 'report_id');
    }

    public function supply(): BelongsTo
    {
        return $this->belongsTo(Supply::class);
    }

    public function stockMovement(): BelongsTo
    {
        return $this->belongsTo(StockMovement::class);
    }
}
