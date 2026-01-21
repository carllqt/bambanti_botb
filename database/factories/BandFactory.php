<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;
use App\Models\Band;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Band>
 */
class BandFactory extends Factory
{
    protected $model = Band::class;

    public function definition(): array
    {
        $bandName = $this->faker->unique()->company(); // random band-like name

        return [
            'band_name'   => $bandName,
            'profile_img' => $this->faker->imageUrl(400, 400, 'music'),
            'slug'        => Str::slug($bandName),
        ];
    }
}
