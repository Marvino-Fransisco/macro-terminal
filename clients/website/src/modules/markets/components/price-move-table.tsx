"use client";

import { DataGrid, type DataGridColumn } from "bokman-ui/data-grid";
import { useMemo } from "react";
import { numberColumn } from "@/lib/grid-column";
import { formatChange } from "@/lib/price-format";
import type { PriceMove } from "../api/types";

const metrics: DataGridColumn[] = [
  { key: "periodDate", label: "Date", render: ({ periodDate }) => String(periodDate ?? "No data") },
  {
    key: "value",
    label: "Last",
    align: "end",
    render: ({ value, decimals }) => {
      if (typeof value !== "number" || typeof decimals !== "number") {
        return "–";
      }

      return value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    },
  },
  numberColumn("dayChange", "Day (%)", formatChange),
  numberColumn("monthChange", "1 month (%)", formatChange),
  numberColumn("quarterChange", "3 months (%)", formatChange),
  numberColumn("yearChange", "1 year (%)", formatChange),
  numberColumn("againstAverage", "Against 200-day average (%)", formatChange),
];

type PriceMoveTableProps = { label: string; heading: string; rates: PriceMove[] };

export function PriceMoveTable({ label, heading, rates }: PriceMoveTableProps) {
  const rows = useMemo(() => rates.map((rate) => ({ ...rate, id: rate.code })), [rates]);

  return (
    <DataGrid
      label={label}
      columns={[{ key: "name", label: heading, pin: true }, ...metrics]}
      rows={rows}
      exportName={`${label}.csv`}
    />
  );
}
