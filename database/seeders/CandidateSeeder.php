<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Band;
use Illuminate\Support\Str;

class CandidateSeeder extends Seeder
{
    public function run(): void
    {
        for ($i = 1; $i <= 10; $i++) {
            Band::create([
                'band_name'   => 'Band ' . $i,
                'profile_img' => 'bands/' . $i . '.jpg',
                'slug'        => Str::slug('Band ' . $i),
            ]);
        }
    }
}
