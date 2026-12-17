<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use App\Models\ReservationRoom;
use App\Models\Room;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ReservationController extends Controller
{
    public function mine(Request $request)
    {
        $reservations = $request->user()
            ->reservations()
            ->with('items.room.type', 'payments')
            ->latest()
            ->paginate(10);

        return response()->json($reservations);
    }

    public function clientDashboard(Request $request): JsonResponse
    {
        $userReservations = Reservation::where('user_id', $request->user()->id);

        return response()->json([
            'counts' => [
                'total' => (clone $userReservations)->count(),
                'pending' => (clone $userReservations)->where('status', 'pending')->count(),
            ],
            'latest' => (clone $userReservations)
                ->with('items.room.type')
                ->latest()
                ->take(3)
                ->get(),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'room_id' => 'required|exists:rooms,id',
            'check_in' => 'required|date|after_or_equal:today',
            'check_out' => 'required|date|after:check_in',
            'guests' => 'required|integer|min:1|max:10',
            'special_requests' => 'nullable|string|max:1000',
        ]);
        $checkIn = Carbon::parse($data['check_in']);
        $checkOut = Carbon::parse($data['check_out']);
        $nights = $checkIn->diffInDays($checkOut);

        return DB::transaction(function () use ($request, $data, $checkIn, $checkOut, $nights) {
            $room = Room::with('type')->lockForUpdate()->findOrFail($data['room_id']);
            if ($room->status !== 'available') {
                return response()->json(['message' => 'Cette chambre n’est pas disponible.'], 422);
            }
            if ($data['guests'] > $room->type->capacity) {
                return response()->json(['message' => 'Capacité maximale dépassée.'], 422);
            }
            $conflict = ReservationRoom::where('room_id', $room->id)
                ->whereHas('reservation', function ($query) use ($checkIn, $checkOut) {
                    $query->whereIn('status', ['pending', 'confirmed', 'checked_in'])
                        ->whereDate('check_in', '<', $checkOut)
                        ->whereDate('check_out', '>', $checkIn);
                })
                ->exists();
            if ($conflict) {
                return response()->json(['message' => 'Cette chambre est déjà réservée pour ces dates.'], 409);
            }
            $price = (float) ($room->price_override ?? $room->type->base_price);
            $reservation = Reservation::create([
                'user_id' => $request->user()->id,
                'reference' => 'STF-'.strtoupper(Str::random(8)),
                'check_in' => $checkIn,
                'check_out' => $checkOut,
                'guests' => $data['guests'],
                'status' => 'pending',
                'total_amount' => $price * $nights,
                'special_requests' => $data['special_requests'] ?? null,
            ]);
            $reservation->items()->create([
                'room_id' => $room->id,
                'nightly_price' => $price,
                'nights' => $nights,
                'subtotal' => $price * $nights,
            ]);

            return response()->json($reservation->load('items.room.type'), 201);
        });
    }

    public function adminIndex(Request $request)
    {
        $reservations = Reservation::with('user', 'items.room.type')
            ->latest()
            ->paginate(20);

        return response()->json($reservations);
    }

    public function updateStatus(Request $request, Reservation $reservation)
    {
        $data = $request->validate([
            'status' => 'required|in:pending,confirmed,checked_in,checked_out,cancelled',
        ]);
        $reservation->update(['status' => $data['status']]);

        return response()->json($reservation->load('user', 'items.room.type'));
    }
}
