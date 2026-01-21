<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BandScore extends Model
{
    use HasFactory;

    protected $fillable = [
        'band_id',
        'judge_id',
        'musicianship',
        'creativity',
        'stagePresence',
    ];

    public function band()
    {
        return $this->belongsTo(Band::class);
    }

    public function judge()
    {
        return $this->belongsTo(User::class, 'judge_id');
    }
}
