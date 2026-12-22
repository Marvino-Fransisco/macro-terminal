"use client";

import { Heatmap } from "bokman-ui/heatmap";

type RateGapMapProps = { columns: string[]; rows: { label: string; values: (number | null)[] }[] };

export function RateGapMap({ columns, rows }: RateGapMapProps) {
  return (
    <Heatmap
      label="Rate gap"
      columns={columns}
      rows={rows}
      formatValue={(value) => `${value > 0 ? "+" : ""}${value.toFixed(2)}`}
    />
  );
}
