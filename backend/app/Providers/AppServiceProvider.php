<?php

namespace App\Providers;

use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void {}

    public function boot(): void
    {
        Schema::defaultStringLength(191);
        Gate::define(
            'manage-hotel',
            fn (User $user) => in_array(trim($user->role), [
                'administrator',
                'manager',
                'receptionist',
            ], true),
        );
        Gate::define('view-client-dashboard', fn (User $user) => trim($user->role) === 'client');
    }
}
