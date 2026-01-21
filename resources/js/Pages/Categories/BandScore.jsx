"use client";

import React, { useRef, useState } from "react";
import { router } from "@inertiajs/react";
import PageLayout from "@/Layouts/PageLayout";
import { toast } from "sonner";
import MusicianshipCard from "./Partials/MusicianshipCard";
import CreativityCard from "./Partials/CreativityCard";
import StagePresenceCard from "./Partials/StagePresenceCard";
import ScoreAlertDialog from "./Partials/ScoreAlertDialog";

const BandScore = ({ band }) => {
    const scoresRef = useRef(
        band.existing_scores || {
            musicianship: "",
            creativity: "",
            stagePresence: "",
        },
    );

    const [submitted, setSubmitted] = useState(!!band.existing_scores);
    const [_, rerender] = useState(0);

    const handleScoreChange = (category, value) => {
        scoresRef.current[category] = value;
        rerender((r) => r + 1);
    };

    const allScoresFilled = Object.values(scoresRef.current).every(
        (val) => val !== "" && val !== null,
    );

    const handleSubmit = () => {
        if (!allScoresFilled) {
            toast.error("Please fill in all scores before submitting!");
            return;
        }

        router.post(
            `/bands/${band.id}/scores`,
            { scores: scoresRef.current },
            {
                onSuccess: () => {
                    toast.success("Scores submitted successfully!");
                    setSubmitted(true);
                },
                onError: () => {
                    toast.error("Failed to submit scores.");
                },
            },
        );
    };

    const musicians = [band];

    return (
        <PageLayout>
            <div className="flex flex-col items-center gap-6 mt-10">
                <div className="relative w-32 h-32 rounded-full flex items-center justify-center">
                    {/* Soft fading glow layer */}
                    <div className="absolute inset-0 rounded-full bg-yellow-400/40 blur-md"></div>

                    {/* Image with layered glow */}
                    <div
                        className="relative w-32 h-32 rounded-full overflow-hidden
        [filter:drop-shadow(0_0_6px_rgba(250,204,21,0.6))_drop-shadow(0_0_12px_rgba(250,204,21,0.4))_drop-shadow(0_0_20px_rgba(250,204,21,0.2))]"
                    >
                        <img
                            src="/bambanti.jpg"
                            alt="Bambanti Festival Logo"
                            className="w-full h-full object-cover rounded-full"
                        />
                    </div>
                </div>

                <div className="text-center">
                    <h2 className="text-3xl font-bold text-neutral-200">
                        {band.band_name}
                    </h2>
                </div>

                <div className="w-full flex flex-row gap-6 justify-center items-start">
                    <MusicianshipCard
                        musicians={musicians}
                        scoresRef={scoresRef}
                        onScoreChange={(id, val) =>
                            handleScoreChange("musicianship", val)
                        }
                        submitted={submitted}
                    />

                    <CreativityCard
                        musicians={musicians}
                        scoresRef={scoresRef}
                        onScoreChange={(id, val) =>
                            handleScoreChange("creativity", val)
                        }
                        submitted={submitted}
                    />

                    <StagePresenceCard
                        musicians={musicians}
                        scoresRef={scoresRef}
                        onScoreChange={(id, val) =>
                            handleScoreChange("stagePresence", val)
                        }
                        submitted={submitted}
                    />
                </div>

                <ScoreAlertDialog
                    scoresRef={scoresRef}
                    allScoresFilled={allScoresFilled}
                    handleSubmit={handleSubmit}
                    submitted={submitted}
                />
            </div>
        </PageLayout>
    );
};

export default BandScore;
