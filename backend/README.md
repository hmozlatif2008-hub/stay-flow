# STAYFLOW backend

This Laravel application provides the MySQL-backed API for the STAYFLOW frontend.

## Local setup

1. Create the `stayflow_db` MySQL database.
2. Copy `.env.example` to `.env` and enter the local MySQL credentials.
3. Run `php artisan key:generate` and `php artisan migrate --seed`.
4. Start the API with `php artisan serve`.

The frontend runs separately from the `frontend` directory with `npm run dev`.

## Code locations

- `app/Http/Controllers/Api/` — request validation and API responses
- `app/Models/` — database models and relationships
- `database/migrations/` — schema changes
- `database/seeders/` — local demo administrator and room data
- `routes/api.php` — API endpoint definitions

See the repository [README](../README.md) and [database notes](../docs/DATABASE.md) for the full development workflow.
