<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Reservation extends Model
{
    protected $fillable = ['user_id', 'reference', 'check_in', 'check_out', 'guests', 'status', 'total_amount', 'special_requests'];

    protected function casts(): array
    {
        return ['check_in' => 'date', 'check_out' => 'date', 'total_amount' => 'decimal:2'];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(ReservationRoom::class);
    }

    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class);
    }
}
