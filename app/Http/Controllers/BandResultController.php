<?php

namespace App\Http\Controllers;

use App\Models\Band;
use App\Models\BandScore;
use App\Models\Judge;
use Inertia\Inertia;

class BandResultController extends Controller
{
    public function totalScores()
    {
        $bands = Band::orderBy('id')->get();
        $criteria = ['musicianship', 'creativity', 'stagePresence'];

        $bands = $bands->map(function ($band) use ($criteria) {
            $bandArray = $band->toArray();
            $total = 0.0;

            foreach ($criteria as $criterion) {
                $score = (float) BandScore::where('band_id', $band->id)->sum($criterion);
                $bandArray[$criterion] = round($score, 2);
                $total += $score;
            }

            $bandArray['total'] = round($total, 2); // total with 2 decimals
            return $bandArray;
        });

        $sortedBands = $bands->sortByDesc('total')->values();

        // Assign ranks properly
        $rankedBands = [];
        $rank = 1;
        $previousTotal = null;

        foreach ($sortedBands as $index => $band) {
            if ($previousTotal !== null && $band['total'] === $previousTotal) {
                // same rank
                $band['rank'] = $rank;
            } else {
                // new rank
                $rank = $index + 1;
                $band['rank'] = $rank;
            }
            $previousTotal = $band['total'];
            $rankedBands[] = $band;
        }

        return Inertia::render('Admin/BandResult', [
            'bands' => $rankedBands,
            'criteria' => $criteria,
        ]);
    }

    public function resultPerCriteria()
    {
        $criteria = [
            'musicianship' => 'Musicianship',
            'creativity' => 'Creativity and Originality',
            'stagePresence' => 'Stage Presence & Performance',
        ];

        $bands = Band::orderBy('id')->get();

        $criteriaTables = [];

        foreach ($criteria as $key => $label) {
            $rows = [];

            foreach ($bands as $band) {
                // Get all scores for this band with judge info
                $scores = BandScore::with('judge')
                    ->where('band_id', $band->id)
                    ->get();

                $judgeScores = [];
                $total = 0;

                foreach ($scores as $score) {
                    $value = (float) $score->$key;

                    $judgeScores[] = [
                        'judge_id' => $score->judge->id,
                        'judge_name' => $score->judge->name,
                        'score' => round($value, 2),
                    ];

                    $total += $value;
                }

                $rows[] = [
                    'band_id' => $band->id,
                    'band_name' => $band->band_name,
                    'judges' => $judgeScores,
                    'total' => round($total, 2),
                ];
            }

            $criteriaTables[] = [
                'criterion_key' => $key,
                'criterion_label' => $label,
                'bands' => $rows,
            ];
        }

        return Inertia::render('Admin/BandJudgeResult', [
            'criteriaTables' => $criteriaTables,
        ]);
    }
}
