<?php

namespace App\Http\Controllers;

use App\Models\Band;
use App\Models\BandScore;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class BandController extends Controller
{
    public function band($bandSlug)
    {
        $band = Band::where('slug', $bandSlug)->firstOrFail();
        $judgeId = Auth::id();

        $existingScores = BandScore::where('judge_id', $judgeId)
            ->where('band_id', $band->id)
            ->first();

        $band->existing_scores = $existingScores ? [
            'musicianship' => $existingScores->musicianship,
            'creativity' => $existingScores->creativity,
            'stagePresence' => $existingScores->stagePresence,
        ] : null;

        return Inertia::render('Categories/BandScore', [
            'band' => $band,
        ]);
    }
}
