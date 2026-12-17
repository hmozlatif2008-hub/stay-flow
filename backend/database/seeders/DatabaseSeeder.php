<?php

namespace Database\Seeders;

use App\Models\Room;
use App\Models\RoomType;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@stayflow.test'],
            [
                'name' => 'STAYFLOW Administrator',
                'password' => 'password',
                'role' => 'administrator',
                'phone' => '+212600000000',
            ],
        );

        User::updateOrCreate(
            ['email' => 'receptionist@stayflow.test'],
            [
                'name' => 'STAYFLOW Receptionist',
                'password' => 'password',
                'role' => 'receptionist',
                'phone' => '+212600000001',
            ],
        );

        $roomTypes = [
            [
                'name' => 'Deluxe Ocean View',
                'description' => 'A refined room with a panoramic ocean view, soft natural light and premium comfort.',
                'capacity' => 2,
                'base_price' => 1250,
                'image_url' => 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200',
                'amenities' => ['King bed', 'Ocean view', 'Wi-Fi', 'Breakfast'],
            ],
            [
                'name' => 'Executive Suite',
                'description' => 'A spacious suite with a separate lounge and thoughtful luxury details.',
                'capacity' => 3,
                'base_price' => 1850,
                'image_url' => 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200',
                'amenities' => ['Suite lounge', 'King bed', 'Wi-Fi', 'Breakfast', 'Mini bar'],
            ],
            [
                'name' => 'Classic Double',
                'description' => 'A calm, elegant room designed for a restful city escape.',
                'capacity' => 2,
                'base_price' => 850,
                'image_url' => 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200',
                'amenities' => ['Queen bed', 'Wi-Fi', 'Air conditioning'],
            ],
            [
                'name' => 'Family Room',
                'description' => 'A spacious room with two double beds, perfect for families.',
                'capacity' => 4,
                'base_price' => 950,
                'image_url' => 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200',
                'amenities' => ['Two double beds', 'Wi-Fi', 'Air conditioning', 'Breakfast'],
            ],
            [
                'name' => 'Presidential Suite',
                'description' => 'An opulent suite with a private terrace and exclusive amenities.',
                'capacity' => 4,
                'base_price' => 3500,
                'image_url' => 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200',
                'amenities' => ['Private terrace', 'King bed', 'Wi-Fi', 'Breakfast', 'Mini bar', 'Jacuzzi'],
            ],
        ];

        foreach ($roomTypes as $typeIndex => $roomTypeData) {
            $roomType = RoomType::firstOrCreate(
                ['name' => $roomTypeData['name']],
                $roomTypeData,
            );

            for ($roomNumber = 1; $roomNumber <= 4; $roomNumber++) {
                Room::firstOrCreate(
                    ['number' => sprintf('%d%02d', $typeIndex + 1, $roomNumber)],
                    [
                        'room_type_id' => $roomType->id,
                        'floor' => $typeIndex + 1,
                        'status' => 'available',
                    ],
                );
            }
        }
    }
}
