# STAYFLOW

STAYFLOW is a hotel booking website with a React frontend and a Laravel API. Guests can browse rooms, create an account, request a reservation and contact the hotel. Staff can manage rooms, reservations and guest messages.

## Project structure

```text
STAYFLOW/
├── backend/
│   ├── app/Http/Controllers/Api/   # API endpoints
│   ├── app/Models/                 # Eloquent models
│   ├── database/migrations/        # MySQL schema
│   └── routes/api.php              # API route definitions
├── docs/                           # Database notes and manual checklist
└── frontend/
    └── src/
        ├── components/             # Shared navigation, footer and room card
        ├── context/                # Signed-in user state
        ├── pages/                  # Home, contact, account and admin pages
        └── utils/                  # Shared helpers
```

## Requirements

- PHP 8.3 or newer and Composer
- MySQL 8 or a compatible MariaDB server
- Node.js 20 or newer and npm

## First-time setup

1. Create a MySQL database named `stayflow_db`.
2. Copy `backend/.env.example` to `backend/.env`, set the MySQL username and password, then generate the Laravel key:

   ```powershell
   cd backend
   Copy-Item .env.example .env
   php artisan key:generate
   ```

3. Create the tables and starter room data:

   ```powershell
   php artisan migrate --seed
   ```

4. In a second terminal, install the frontend dependencies and start Vite:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

5. In the backend terminal, start Laravel:

   ```powershell
   php artisan serve
   ```

Open the frontend at <http://localhost:5173>. The API runs at <http://127.0.0.1:8000/api>.

For subsequent runs, start `npm run dev` in `frontend` and `php artisan serve` in `backend`. The frontend's `start` script is named `dev`.

## Demo administrator

- Email: `admin@stayflow.test`
- Password: `password`

Change the demo password before using the application outside a local development environment.

## Main pages

- `/` — hotel introduction and room collection
- `/contact` — guest contact form
- `/login` and `/register` — guest account access
- `/book/:roomId` — reservation request
- `/my-bookings` — signed-in guest reservations
- `/admin` — room, reservation and contact-message management

Contact form submissions are stored in MySQL and can be reviewed under **Guest messages** in the admin area. Reservation requests are recorded as pending; the demo does not take online payments or send email automatically.

## API overview

- Authentication: `POST /api/register`, `POST /api/login`, `POST /api/logout`, `GET /api/me`
- Rooms: `GET /api/rooms`, `GET /api/rooms/{room}`
- Reservations: `POST /api/reservations`, `GET /api/my-reservations`
- Contact: `POST /api/contact`
- Admin: dashboard, room and reservation management, and `/api/admin/contact-messages`

See [docs/DATABASE.md](docs/DATABASE.md) for the database relationships and [docs/TESTING.md](docs/TESTING.md) for a manual review checklist.

## Presentation resources

- [AHOK1 project overview](AHOK1.md)
- [AHOK2 file-by-file code guide](AHOK2.md)
- [UML class diagram](UML_STAYFLOW.png)

