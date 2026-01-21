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
    Route::get('/bands/band-1', [BandController::class, 'band'])->name('band_1')->defaults('bandSlug', 'band-1');
    Route::get('/bands/band-2', [BandController::class, 'band'])->name('band_2')->defaults('bandSlug', 'band-2');
    Route::get('/bands/band-3', [BandController::class, 'band'])->name('band_3')->defaults('bandSlug', 'band-3');
    Route::get('/bands/band-4', [BandController::class, 'band'])->name('band_4')->defaults('bandSlug', 'band-4');
    Route::get('/bands/band-5', [BandController::class, 'band'])->name('band_5')->defaults('bandSlug', 'band-5');
    Route::get('/bands/band-6', [BandController::class, 'band'])->name('band_6')->defaults('bandSlug', 'band-6');
    Route::get('/bands/band-7', [BandController::class, 'band'])->name('band_7')->defaults('bandSlug', 'band-7');
    Route::get('/bands/band-8', [BandController::class, 'band'])->name('band_8')->defaults('bandSlug', 'band-8');
    Route::get('/bands/band-9', [BandController::class, 'band'])->name('band_9')->defaults('bandSlug', 'band-9');
    Route::get('/bands/band-10', [BandController::class, 'band'])->name('band_10')->defaults('bandSlug', 'band-10');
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
