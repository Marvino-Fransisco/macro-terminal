"use client";

import { DataGrid, type DataGridColumn } from "bokman-ui/data-grid";
import Link from "next/link";
import { useMemo } from "react";
import { numberColumn } from "@/lib/grid-column";
import { againstAverage, formatChange, formatPrice } from "@/lib/price-format";
import type { Price } from "@/modules/prices";
import { companyPath, formatShare } from "../lib/format";

const columns: DataGridColumn[] = [
  {
    key: "ticker",
    label: "Ticker",
    pin: true,
    render: ({ id }) => (
      <Link href={companyPath(id)} className="font-medium underline-offset-4 hover:underline">
        {id}
      </Link>
    ),
  },
  { key: "day", label: "Date", render: ({ day }) => String(day ?? "No price") },
  numberColumn("price", "Last close", formatPrice),
  numberColumn("changePercent", "Day (%)", formatChange),
  numberColumn("monthReturn", "1 month (%)", formatChange),
  numberColumn("quarterReturn", "3 months (%)", formatChange),
  numberColumn("yearReturn", "1 year (%)", formatChange),
  numberColumn("againstAverage", "Against 200-day average (%)", formatChange),
  numberColumn("belowHighPercent", "Below 1-year high (%)", formatShare),
];

type PriceTableProps = { prices: Price[] };

export function PriceTable({ prices }: PriceTableProps) {
  const rows = useMemo(
    () =>
      prices.map((item) => ({
        ...item,
        id: item.ticker,
        againstAverage: againstAverage(item.price, item.longAverage),
      })),
    [prices],
  );

  return <DataGrid label="Watchlist prices" columns={columns} rows={rows} exportName="watchlist.csv" />;
}
