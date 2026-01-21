<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Band;
use App\Models\BandScore;
use Illuminate\Support\Facades\Auth;

class BandScoreController extends Controller
{
    public function store(Request $request, Band $band)
    {
        $judgeId = Auth::id();

        $data = $request->validate([
            'scores.musicianship' => 'required|numeric|min:0|max:40',
            'scores.creativity' => 'required|numeric|min:0|max:40',
            'scores.stagePresence' => 'required|numeric|min:0|max:40',
        ]);

        $scores = $data['scores'];

        $bandScore = BandScore::updateOrCreate(
            [
                'band_id' => $band->id,
                'judge_id' => $judgeId,
            ],
            [
                'musicianship' => $scores['musicianship'],
                'creativity' => $scores['creativity'],
                'stagePresence' => $scores['stagePresence'],
            ]
        );

        return redirect()->back()->with('success', 'Scores submitted successfully!');
    }
}
