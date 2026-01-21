"use client";

import React from "react";
import { HoverBorderGradient } from "@/Components/ui/hover-border-gradient";
import {
    AlertDialog,
    AlertDialogTrigger,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogCancel,
    AlertDialogAction,
} from "@/components/ui/alert-dialog";

const ScoreAlertDialog = ({
    scoresRef,
    allScoresFilled,
    handleSubmit,
    submitted = false,
}) => {
    const scores = scoresRef.current;

    const rows = [
        { label: "Musicianship", value: scores.musicianship },
        { label: "Creativity & Originality", value: scores.creativity },
        { label: "Stage Presence & Performance", value: scores.stagePresence },
    ];

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <HoverBorderGradient
                    as="button"
                    containerClassName="rounded-full"
                    className={`px-6 py-3 text-lg font-semibold ${
                        !allScoresFilled || submitted
                            ? "opacity-50 cursor-not-allowed"
                            : ""
                    }`}
                    disabled={!allScoresFilled || submitted}
                >
                    Submit Scores
                </HoverBorderGradient>
            </AlertDialogTrigger>

            <AlertDialogContent className="sm:max-w-md bg-neutral-900 text-white rounded-xl">
                <AlertDialogHeader>
                    <AlertDialogTitle>Confirm Scores</AlertDialogTitle>
                    <AlertDialogDescription>
                        Please review each category before submitting.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                {/* SCORE SUMMARY */}
                <div className="mt-4 space-y-3">
                    {rows.map((row) => (
                        <div
                            key={row.label}
                            className="flex justify-between items-center bg-neutral-800 px-4 py-2 rounded-lg"
                        >
                            <span className="font-medium">{row.label}</span>
                            <span className="font-bold text-blue-400">
                                {row.value}
                            </span>
                        </div>
                    ))}
                </div>

                <AlertDialogFooter className="mt-6 flex gap-3 justify-end">
                    <AlertDialogCancel asChild>
                        <button className="px-4 py-2 rounded-lg bg-neutral-700 hover:bg-neutral-600">
                            Cancel
                        </button>
                    </AlertDialogCancel>

                    <AlertDialogAction asChild>
                        <button
                            onClick={handleSubmit}
                            disabled={!allScoresFilled}
                            className="px-4 py-2 rounded-lg bg-blue-800 hover:bg-blue-900 disabled:opacity-50"
                        >
                            Confirm & Submit
                        </button>
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

export default ScoreAlertDialog;
