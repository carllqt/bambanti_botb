<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Band extends Model
{
    use HasFactory;

    // Mass assignable fields
    protected $fillable = [
        'band_name',
        'profile_img',
        'slug',
    ];

    /**
     * Relationship: Band has many scores
     */
    public function scores()
    {
        return $this->hasMany(BandScore::class);
    }
}
