"use client";

import React, { useRef, useState } from "react";
import { router, usePage } from "@inertiajs/react";
import PageLayout from "@/Layouts/PageLayout";
import ScoreInput from "./Partials/ScoreInput";
import { toast } from "sonner";

const BandScore = () => {
    const { band, auth } = usePage().props; // single band from backend
    const judgeId = auth?.user?.id;

    const scoresRef = useRef({
        musicianship: "",
        creativity: "",
        stagePresence: "",
    });

    const [submitted, setSubmitted] = useState(false);
    const [_, setRerender] = useState(0);

    const handleScoreChange = (category, value) => {
        scoresRef.current = { ...scoresRef.current, [category]: value };
        setRerender((r) => r + 1);
    };

    const allScoresFilled =
        scoresRef.current.musicianship !== "" &&
        scoresRef.current.creativity !== "" &&
        scoresRef.current.stagePresence !== "";

    const handleSubmit = () => {
        if (!judgeId) return alert("Judge ID missing!");
        if (!allScoresFilled) return alert("Fill all 3 scores!");

        router.post(
            route("band.store_score", { bandId: band.id }),
            {
                judge_id: judgeId,
                scores: scoresRef.current,
            },
            {
                onSuccess: () => {
                    toast.success("Scores submitted!");
                    setSubmitted(true);
                },
                onError: () => toast.error("Failed to submit scores."),
            }
        );
    };

    return (
        <PageLayout>
            <div className="w-full my-10 px-4 flex flex-col items-center gap-8">
                <h2 className="text-2xl font-bold text-white">
                    {band.band_name}
                </h2>

                {/* Musicianship */}
                <div className="w-full max-w-md bg-neutral-900 p-4 rounded-lg flex flex-col gap-2">
                    <p className="text-white font-semibold">Musicianship</p>
                    <ScoreInput
                        value={scoresRef.current.musicianship}
                        onChange={(val) =>
                            handleScoreChange("musicianship", val)
                        }
                        max={15}
                        disabled={submitted}
                    />
                </div>

                {/* Creativity */}
                <div className="w-full max-w-md bg-neutral-900 p-4 rounded-lg flex flex-col gap-2">
                    <p className="text-white font-semibold">
                        Creativity & Originality
                    </p>
                    <ScoreInput
                        value={scoresRef.current.creativity}
                        onChange={(val) => handleScoreChange("creativity", val)}
                        max={15}
                        disabled={submitted}
                    />
                </div>

                {/* Stage Presence */}
                <div className="w-full max-w-md bg-neutral-900 p-4 rounded-lg flex flex-col gap-2">
                    <p className="text-white font-semibold">
                        Stage Presence & Performance
                    </p>
                    <ScoreInput
                        value={scoresRef.current.stagePresence}
                        onChange={(val) =>
                            handleScoreChange("stagePresence", val)
                        }
                        max={15}
                        disabled={submitted}
                    />
                </div>

                <button
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
                    onClick={handleSubmit}
                    disabled={submitted || !allScoresFilled}
                >
                    Submit Scores
                </button>
            </div>
        </PageLayout>
    );
};

export default BandScore;
