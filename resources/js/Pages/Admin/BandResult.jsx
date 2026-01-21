"use client";

import React from "react";
import PageLayout from "@/Layouts/PageLayout";
import ResultTable from "./Partials/ResultTable";

const BandResult = ({ bands = [], criteria = [] }) => {
    return (
        <PageLayout>
            <h2 className="text-white text-xl font-bold mb-6 flex justify-center mt-6">
                Bambamti Festival Battle of the Bands - Result
            </h2>

            <ResultTable bands={bands} criteria={criteria} />
        </PageLayout>
    );
};

export default BandResult;
