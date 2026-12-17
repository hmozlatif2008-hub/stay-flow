# Database design

STAYFLOW uses MySQL. Set the connection values in `backend/.env` before running migrations.

## Tables

| Table | Purpose |
| --- | --- |
| `users` | Guest and staff accounts. The `role` column distinguishes clients, receptionists, managers and administrators. |
| `room_types` | Room category, capacity, base price, image and amenities. |
| `rooms` | Physical rooms, their category, floor, status and optional price override. |
| `reservations` | Guest, reference, stay dates, guest count, status and total. |
| `reservation_rooms` | Room assigned to a reservation, with a price snapshot for the booking. |
| `payments` | Manual payment record, method, status and transaction reference. |
| `contact_messages` | Guest name, reply email, message and the time staff marked it as read. |
| `personal_access_tokens` | Sanctum API tokens used by signed-in guests and staff. |

## Relationships

- A room type has many physical rooms.
- A guest has many reservations.
- A reservation has one or more room records and may have payment records.
- A room may appear in many reservation records over time.

## Reservation overlap

An existing stay conflicts when:

```text
existing.check_in < requested.check_out
AND existing.check_out > requested.check_in
```

Pending, confirmed and checked-in reservations block overlapping dates. The API checks availability within a database transaction.

## Contact messages

The public `POST /api/contact` endpoint validates and stores guest messages. Staff can list them using `GET /api/admin/contact-messages` and mark one as read using `PATCH /api/admin/contact-messages/{id}/read`.
