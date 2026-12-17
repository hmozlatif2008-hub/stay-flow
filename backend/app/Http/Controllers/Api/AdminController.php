<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use App\Models\Room;
use App\Models\User;

class AdminController extends Controller
{
    public function dashboard()
    {
        return response()->json([
            'rooms' => Room::count(),
            'available_rooms' => Room::where('status', 'available')->count(),
            'reservations' => Reservation::count(),
            'pending' => Reservation::where('status', 'pending')->count(),
            'clients' => User::where('role', 'client')->count(),
            'revenue' => Reservation::whereIn('status', ['confirmed', 'checked_in', 'checked_out'])->sum('total_amount'),
            'latest' => Reservation::with('user', 'items.room')->latest()->take(6)->get(),
        ]);
    }
}
