"use client";

import React from "react";
import ScoreInput from "./ScoreInput";

const MusicianshipCard = ({
    musicians,
    maxScore = 40,
    scoresRef,
    onScoreChange,
    submitted = false,
}) => {
    const musician = musicians[0]; // only one band/musician
    if (!musician) return null;

    const imageSrc = musician.profile_img || "/bands/placeholder.jpg";

    // Category-based change
    const handleScoreChange = (val) => {
        onScoreChange("musicianship", val); // pass category name
    };

    const currentScore = scoresRef.current.musicianship ?? "";

    return (
        <div className="w-full max-w-sm p-4">
            <div className="bg-neutral-900 border border-white/20 rounded-xl p-4 shadow-[0_4px_15px_rgba(255,255,255,0.3)] flex flex-col items-center gap-3">
                <img
                    src="/bambanti.jpg"
                    alt={musician.band_name}
                    className="w-full h-72 object-cover rounded-md"
                />

                <h3 className="font-bold text-white text-center truncate px-2">
                    Musicianship
                </h3>

                <ScoreInput
                    value={currentScore}
                    onChange={handleScoreChange}
                    max={maxScore}
                    disabled={submitted}
                />
            </div>
        </div>
    );
};

export default MusicianshipCard;
