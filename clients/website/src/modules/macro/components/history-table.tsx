"use client";

import { DataGrid } from "bokman-ui/data-grid";
import { useState } from "react";
import type { Metric, Point } from "../api/types";
import { formatValue } from "../lib/format";

type HistoryTableProps = { metric: Metric; points: Point[] };

export function HistoryTable({ metric, points }: HistoryTableProps) {
  const [open, setOpen] = useState(false);

  return (
    <details className="min-w-0 text-sm" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="cursor-pointer font-medium">Historical values ({points.length})</summary>
      {open && (
        <DataGrid
          className="mt-3"
          label={`${metric.name} history`}
          exportName={`${metric.code}.csv`}
          rows={points.toReversed().map(({ periodDate, value }) => ({ id: periodDate, periodDate, value }))}
          columns={[
            { key: "periodDate", label: "Date", filter: true },
            {
              key: "value",
              label: metric.name,
              align: "end",
              render: ({ value }) => formatValue(Number(value), metric),
            },
          ]}
        />
      )}
    </details>
  );
}
