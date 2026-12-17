<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rooms', function (Blueprint $t) {
            $t->id();
            $t->foreignId('room_type_id')->constrained()->cascadeOnDelete();
            $t->string('number')->unique();
            $t->unsignedTinyInteger('floor')->nullable();
            $t->enum('status', ['available', 'occupied', 'maintenance'])->default('available');
            $t->decimal('price_override', 10, 2)->nullable();
            $t->text('description')->nullable();
            $t->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rooms');
    }
};
