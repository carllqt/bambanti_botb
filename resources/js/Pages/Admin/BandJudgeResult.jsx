"use client";

import React from "react";
import PageLayout from "@/Layouts/PageLayout";
import CategoryResultTable from "./Partials/CategoryResultTable";

const BandJudgeResult = ({
    title = "Bambanti Festival Battle of the Bands",
    criteriaTables = [],
}) => {
    return (
        <PageLayout>
            <h2 className="text-white text-xl font-bold mb-6 flex justify-center mt-6">
                Bambamti Festival Battle of the Bands - Result
            </h2>
            {criteriaTables.map((c) => {
                const tableRef = React.createRef();
                return (
                    <CategoryResultTable
                        key={c.criterion_key}
                        title={title}
                        criterionLabel={c.criterion_label}
                        bands={c.bands}
                        tableRef={tableRef}
                    />
                );
            })}
        </PageLayout>
    );
};

export default BandJudgeResult;
