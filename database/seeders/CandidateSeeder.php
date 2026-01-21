<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Band;
use Illuminate\Support\Str;

class CandidateSeeder extends Seeder
{
    public function run(): void
    {
        $bands = [
            '5TH ID BAND',
            'MIGHTY BAND',
            'BANDILA',
            'MYXTURE',
            'REVERIE',
            'AGIMAT',
            'HADAK',
            'PUNLA',
            'ULTRAVIOLET',
            'KALAKIP',
        ];

        foreach ($bands as $index => $bandName) {
            Band::create([
                'band_name'   => $bandName,
                'profile_img' => 'bands/' . ($index + 1) . '.jpg',
                'slug'        => Str::slug($bandName),
            ]);
        }
    }
}
