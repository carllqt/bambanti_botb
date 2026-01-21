"use client";

import React from "react";
import {
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableCell,
    TableHead,
    TableCaption,
} from "@/components/ui/table";
import PrintButton from "./PrintButton";

const CategoryResultTable = ({
    title,
    criterionLabel,
    bands = [],
    tableRef,
}) => {
    return (
        <div className="p-4 mb-8">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-white text-xl font-bold">
                    {criterionLabel}
                </h2>
                <PrintButton
                    title={`${title} - ${criterionLabel}`}
                    tableRef={tableRef}
                />
            </div>

            <div ref={tableRef}>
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
                    <TableCaption className="text-white">
                        {criterionLabel}
                    </TableCaption>

                    <TableHeader>
                        <TableRow>
                            <TableHead>Band Name</TableHead>
                            {bands[0]?.judges?.map((judge) => (
                                <TableHead
                                    key={judge.judge_id}
                                    className="text-center"
                                >
                                    {judge.judge_name}
                                </TableHead>
                            ))}
                            <TableHead className="text-center">Total</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {bands.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={bands[0]?.judges?.length + 3}
                                    className="text-center"
                                >
                                    No results available
                                </TableCell>
                            </TableRow>
                        ) : (
                            bands.map((band, index) => (
                                <TableRow
                                    key={band.band_id || index}
                                    className={
                                        "bg-yellow-600 text-black font-bold hover:bg-yellow-500"
                                    }
                                >
                                    <TableCell>{band.band_name}</TableCell>
                                    {band.judges.map((j) => (
                                        <TableCell
                                            key={j.judge_id}
                                            className="text-center"
                                        >
                                            {Number(j.score ?? 0).toFixed(2)}
                                        </TableCell>
                                    ))}
                                    <TableCell className="text-center">
                                        {Number(band.total ?? 0).toFixed(2)}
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

export default CategoryResultTable;
