<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\Request;

class ContactMessageController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:120',
            'email' => 'required|email|max:255',
            'message' => 'required|string|min:10|max:3000',
        ]);

        ContactMessage::create($data);

        return response()->json([
            'message' => 'Your note has been received.',
        ], 201);
    }

    public function index()
    {
        return response()->json(
            ContactMessage::latest()->paginate(20),
        );
    }

    public function markAsRead(ContactMessage $contactMessage)
    {
        $contactMessage->forceFill(['read_at' => now()])->save();

        return response()->json($contactMessage->fresh());
    }
}
