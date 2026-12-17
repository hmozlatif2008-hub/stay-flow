<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class RoomType extends Model
{
    protected $fillable = ['name', 'description', 'capacity', 'base_price', 'image_url', 'amenities'];

    protected function casts(): array
    {
        return ['amenities' => 'array', 'base_price' => 'decimal:2'];
    }

    public function rooms(): HasMany
    {
        return $this->hasMany(Room::class);
    }
}
