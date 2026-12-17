<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Room;
use Illuminate\Http\Request;

class RoomController extends Controller
{
    public function index(Request $request)
    {
        $query = Room::with('type')->where('status', 'available');
        if ($request->filled('guests')) {
            $query->whereHas('type', fn ($q) => $q->where('capacity', '>=', (int) $request->guests));
        }

        return response()->json($query->orderBy('number')->paginate(12));
    }

    public function show(Room $room)
    {
        return response()->json($room->load('type'));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'room_type_id' => 'required|exists:room_types,id',
            'number' => 'required|string|max:20|unique:rooms,number',
            'floor' => 'nullable|integer',
            'status' => 'required|in:available,occupied,maintenance',
            'price_override' => 'nullable|numeric|min:0',
            'description' => 'nullable|string',
        ]);

        return response()->json(Room::create($data)->load('type'), 201);
    }

    public function update(Request $request, Room $room)
    {
        $data = $request->validate([
            'room_type_id' => 'sometimes|exists:room_types,id',
            'number' => 'sometimes|string|max:20|unique:rooms,number,'.$room->id,
            'floor' => 'nullable|integer',
            'status' => 'sometimes|in:available,occupied,maintenance',
            'price_override' => 'nullable|numeric|min:0',
            'description' => 'nullable|string',
        ]);
        $room->update($data);

        return response()->json($room->load('type'));
    }

    public function destroy(Room $room)
    {
        if ($room->reservationRooms()->exists()) {
            return response()->json(['message' => 'Cette chambre possède un historique de réservation.'], 422);
        }
        $room->delete();

        return response()->json(['message' => 'Chambre supprimée']);
    }
}
