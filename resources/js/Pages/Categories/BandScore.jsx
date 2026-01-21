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
            <div className="flex flex-col items-center gap-4 mt-10">
                <div className="flex items-center gap-8">
                    <div className="relative w-42 h-16  flex items-center justify-center overflow-hidden">
                        <img
                            src="/logo.png"
                            alt="Festival Logo"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="relative w-32 h-32 rounded-full flex items-center justify-center overflow-hidden">
                        <img
                            src="/bambanti.png"
                            alt="Bambanti Festival Logo"
                            className="w-full h-full object-cover rounded-full"
                        />
                    </div>

                    <div className="w-42 h-16 flex-shrink-0 relative overflow-hidden">
                        <img
                            src="/botb.png"
                            alt="Battle of the Bands Logo"
                            className="w-full h-full object-cover"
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
