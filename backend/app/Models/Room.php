<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Room extends Model
{
    protected $fillable = ['room_type_id', 'number', 'floor', 'status', 'price_override', 'description'];

    protected function casts(): array
    {
        return ['price_override' => 'decimal:2'];
    }

    public function type(): BelongsTo
    {
        return $this->belongsTo(RoomType::class, 'room_type_id');
    }

    public function reservationRooms(): HasMany
    {
        return $this->hasMany(ReservationRoom::class);
    }

    public function getPriceAttribute(): float
    {
        return (float) ($this->price_override ?? $this->type?->base_price ?? 0);
    }
}
