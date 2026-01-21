"use client";

import React from "react";
import {
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableCell,
    TableHead,
} from "@/components/ui/table";
import PrintButton from "./PrintButton";

const ResultTable = ({ title, bands = [], criteria = [] }) => {
    const tableRef = React.useRef();

    const criteriaDisplayNames = {
        creativity: "Creativity and Originality",
        musicianship: "Musicianship",
        stagePresence: "Stage Presence & Performance",
    };

    return (
        <div className="p-4 mb-8">
            {/* Header with title and print button */}
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-white text-xl font-bold mb-4">
                    {title || " "}
                </h2>
                <PrintButton
                    title={
                        title ||
                        "Bambanti Festival Battle of the Bands - Result"
                    }
                    tableRef={tableRef}
                />
            </div>

            <div ref={tableRef}>
                <h2 className="text-center text-2xl font-bold text-black bg-white py-4 print:block hidden">
                    {title || " "}
                </h2>
                <div className="flex justify-center items-center gap-8 mb-4">
                    {/* Screen & Print Logos */}
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                        <img
                            src="/bambanti.png"
                            alt="Bambanti Festival Logo"
                            className="w-full h-full object-cover rounded-full"
                        />
                    </div>

                    <div className="w-24 h-12 overflow-hidden">
                        <img
                            src="/botb.png"
                            alt="Battle of the Bands Logo"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                <Table className="bg-neutral-900 text-white border border-gray-700">
                    <TableHeader>
                        <TableRow>
                            <TableHead>Band Name</TableHead>
                            {criteria.map((criterion) => (
                                <TableHead
                                    key={criterion}
                                    className="text-center break-words"
                                >
                                    {criteriaDisplayNames[criterion] ||
                                        criterion}
                                </TableHead>
                            ))}
                            <TableHead className="text-center">Total</TableHead>
                            <TableHead className="text-center">
                                Total Ave.
                            </TableHead>
                            <TableHead className="text-center">Rank</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {bands.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={criteria.length + 3}
                                    className="text-center"
                                >
                                    No results available
                                </TableCell>
                            </TableRow>
                        ) : (
                            bands.map((band, index) => (
                                <TableRow
                                    key={band.id || index}
                                    className={
                                        band.rank && band.rank <= 3
                                            ? "bg-yellow-600 text-black font-bold hover:bg-yellow-500"
                                            : ""
                                    }
                                >
                                    <TableCell>
                                        {band.band_name || "-"}
                                    </TableCell>

                                    {criteria.map((criterion) => (
                                        <TableCell
                                            key={criterion}
                                            className="text-center"
                                        >
                                            {Number(
                                                band[criterion] ?? 0,
                                            ).toFixed(2)}
                                        </TableCell>
                                    ))}

                                    <TableCell className="text-center">
                                        {Number(band.total ?? 0).toFixed(2)}
                                    </TableCell>
                                    <TableCell className="text-center">
                                        {Number(band.average ?? 0).toFixed(2)}
                                    </TableCell>
                                    <TableCell className="text-center">
                                        {band.rank ?? "-"}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default ResultTable;
