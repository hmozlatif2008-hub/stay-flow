<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reservation_rooms', function (Blueprint $t) {
            $t->id();
            $t->foreignId('reservation_id')->constrained()->cascadeOnDelete();
            $t->foreignId('room_id')->constrained()->restrictOnDelete();
            $t->decimal('nightly_price', 10, 2);
            $t->unsignedSmallInteger('nights');
            $t->decimal('subtotal', 10, 2);
            $t->timestamps();
            $t->unique(['reservation_id', 'room_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reservation_rooms');
    }
};
