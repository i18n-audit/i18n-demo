<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('todo', function () {
    return Inertia::render('todo', [
        'serverMessages' => [
            'title' => __('Server translated texts'),
            'jsonLine' => __('This line comes from Laravel JSON translations.'),
            'authFailed' => __('auth.failed'),
            'passwordReset' => __('passwords.reset'),
            'unusedProbe' => __('Unused backend probe text'),
        ],
    ]);
})->middleware(['auth', 'verified'])->name('todo');

require __DIR__.'/settings.php';
