"use client";

import { DataGrid, type DataGridColumn } from "bokman-ui/data-grid";
import { FilterBar, type FilterBarFilter, matchFilters } from "bokman-ui/filter-bar";
import Link from "next/link";
import { useState } from "react";
import { numberColumn } from "@/lib/grid-column";
import { againstAverage, formatChange, formatPrice } from "@/lib/price-format";
import type { ScreenerRow } from "../api/types";
import { companyPath, formatMoney, formatMultiple, formatShare } from "../lib/format";

const numbers = [
  numberColumn("revenueGrowth", "Revenue growth (%)", formatChange),
  numberColumn("netMargin", "Net margin (%)", formatShare),
  numberColumn("returnOnEquity", "Return on equity (%)", formatShare),
  numberColumn("debtToEquity", "Debt to equity (%)", formatShare),
  numberColumn("marketValue", "Company value ($)", formatMoney),
  numberColumn("priceToEarnings", "Price to earnings", formatMultiple),
  numberColumn("price", "Price ($)", formatPrice),
  numberColumn("yearReturn", "1 year (%)", formatChange),
  numberColumn("againstAverage", "Against 200-day average (%)", formatChange),
];

const fields = numbers.map(({ key, label }) => ({ key, label, type: "number" as const }));

const columns: DataGridColumn[] = [
  {
    key: "ticker",
    label: "Company",
    pin: true,
    render: ({ id }) => (
      <Link href={companyPath(id)} className="font-medium underline-offset-4 hover:underline">
        {id}
      </Link>
    ),
  },
  { key: "yearEnd", label: "Year to", render: ({ yearEnd }) => String(yearEnd ?? "No figures") },
  ...numbers,
];

function toRow({
  ticker,
  yearEnd,
  revenueGrowth,
  netMargin,
  returnOnEquity,
  debtToEquity,
  valuation,
  price,
}: ScreenerRow) {
  return {
    id: ticker,
    ticker,
    yearEnd,
    revenueGrowth,
    netMargin,
    returnOnEquity,
    debtToEquity,
    marketValue: valuation.marketValue,
    priceToEarnings: valuation.priceToEarnings,
    price: price.price,
    yearReturn: price.yearReturn,
    againstAverage: againstAverage(price.price, price.longAverage),
  };
}

type ScreenerTableProps = { rows: ScreenerRow[] };

export function ScreenerTable({ rows }: ScreenerTableProps) {
  const [filters, setFilters] = useState<FilterBarFilter[]>([]);
  const visible = rows.map(toRow).filter((row) => matchFilters(row, filters));

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <FilterBar
        label="Refine results"
        fields={fields}
        value={filters}
        onValueChange={setFilters}
        count={visible.length}
      />
      <DataGrid label="Companies that pass the screen" columns={columns} rows={visible} exportName="screener.csv" />
    </div>
  );
}
