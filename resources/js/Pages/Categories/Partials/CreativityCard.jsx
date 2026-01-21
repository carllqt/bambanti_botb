"use client";

import React from "react";
import ScoreInput from "./ScoreInput";
import { Lightbulb } from "lucide-react"; // correct icon name
const CreativityCard = ({
    musicians,
    maxScore = 40,
    scoresRef,
    onScoreChange,
    submitted = false,
}) => {
    const musician = musicians[0]; // only one band/musician
    if (!musician) return null;

    const defaultImage = "/bands/placeholder.jpg";
    const imageSrc = musician.profile_img || defaultImage;

    // Use category-based score (simpler)
    const handleScoreChange = (val) => {
        onScoreChange("creativity", val); // pass category name
    };

    const currentScore = scoresRef.current.creativity ?? "";

    return (
        <div className="w-full max-w-sm p-4">
            <div className="bg-neutral-900 border border-white/20 rounded-xl p-4 shadow-[0_4px_15px_rgba(255,255,255,0.3)] flex flex-col items-center gap-3">
                <img
                    src="/bambanti.jpg"
                    alt={musician.band_name}
                    className="w-full h-72 object-cover rounded-md"
                />

                <div className="text-center w-full">
                    <h3 className="font-bold text-white truncate px-2">
                        Creativity and Originality
                    </h3>
                </div>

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

export default CreativityCard;
