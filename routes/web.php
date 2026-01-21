<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BandController;
use App\Http\Controllers\BandScoreController;
use App\Http\Controllers\BandResultController;
use App\Models\Band;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');


Route::middleware(['auth'])->group(function () {
    Route::get('/bands/5th-id-band', [BandController::class, 'band'])
        ->name('band_1')
        ->defaults('bandSlug', '5th-id-band');

    Route::get('/bands/mighty-band', [BandController::class, 'band'])
        ->name('band_2')
        ->defaults('bandSlug', 'mighty-band');

    Route::get('/bands/bandila', [BandController::class, 'band'])
        ->name('band_3')
        ->defaults('bandSlug', 'bandila');

    Route::get('/bands/myxture', [BandController::class, 'band'])
        ->name('band_4')
        ->defaults('bandSlug', 'myxture');

    Route::get('/bands/reverie', [BandController::class, 'band'])
        ->name('band_5')
        ->defaults('bandSlug', 'reverie');

    Route::get('/bands/agimat', [BandController::class, 'band'])
        ->name('band_6')
        ->defaults('bandSlug', 'agimat');

    Route::get('/bands/hadak', [BandController::class, 'band'])
        ->name('band_7')
        ->defaults('bandSlug', 'hadak');

    Route::get('/bands/punla', [BandController::class, 'band'])
        ->name('band_8')
        ->defaults('bandSlug', 'punla');

    Route::get('/bands/ultraviolet', [BandController::class, 'band'])
        ->name('band_9')
        ->defaults('bandSlug', 'ultraviolet');

    Route::get('/bands/kalakip', [BandController::class, 'band'])
        ->name('band_10')
        ->defaults('bandSlug', 'kalakip');
});

Route::middleware(['auth'])->group(
    function () {
        Route::get('/admin/total-scores', [BandResultController::class, 'totalScores'])->name('admin.total_scores');
        Route::get('/admin/scores-per-criteria', [BandResultController::class, 'resultPerCriteria'])->name('admin.scores_per_criteria');
    }
);



Route::middleware(['auth'])->group(function () {
    Route::post('/bands/{band}/scores', [BandScoreController::class, 'store'])
        ->name('bands.scores.store');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
