"use client";

import { DataGrid, type DataGridColumn } from "bokman-ui/data-grid";
import { StatusIndicator } from "bokman-ui/status-indicator";
import { useMemo } from "react";
import { numberColumn } from "@/lib/grid-column";
import type { Position } from "../api/types";
import { formatCount, formatMoney, formatMove, formatShare } from "../lib/format";

const changes = {
  new: { label: "New", tone: "success" },
  added: { label: "Added", tone: "success" },
  trimmed: { label: "Trimmed", tone: "error" },
  unchanged: { label: "No change", tone: "default" },
} as const;

const columns: DataGridColumn[] = [
  { key: "issuer", label: "Company", pin: true, width: 220 },
  numberColumn("value", "Value ($)", formatMoney),
  numberColumn("weight", "Share of the fund (%)", formatShare),
  numberColumn("shares", "Shares", formatCount),
  {
    key: "status",
    label: "Against the quarter before",
    group: true,
    filter: true,
    width: 250,
    render: ({ status, tone }) => (
      <StatusIndicator tone={tone === "success" || tone === "error" ? tone : "default"}>
        {String(status)}
      </StatusIndicator>
    ),
  },
  numberColumn("sharesChange", "Share change (%)", formatMove),
];

type HoldingsTableProps = { positions: Position[] };

export function HoldingsTable({ positions }: HoldingsTableProps) {
  const rows = useMemo(
    () =>
      positions.map((position) => {
        const { label, tone } = changes[position.change];

        return { ...position, id: position.cusip, status: label, tone };
      }),
    [positions],
  );

  return <DataGrid label="Fund holdings" columns={columns} rows={rows} exportName="holdings.csv" />;
}
