import { againstAverage } from "@/modules/prices";
import type { ScreenerRow } from "../api/types";

export type ScreenerFilter = {
  growth?: string | undefined;
  margin?: string | undefined;
  earnings?: string | undefined;
  trend?: string | undefined;
  sort?: string | undefined;
};

export const SORTS = [
  { key: "growth", label: "Fastest revenue growth", read: (row: ScreenerRow) => row.revenueGrowth, isAscending: false },
  { key: "margin", label: "Highest net margin", read: (row: ScreenerRow) => row.netMargin, isAscending: false },
  {
    key: "return",
    label: "Highest return on equity",
    read: (row: ScreenerRow) => row.returnOnEquity,
    isAscending: false,
  },
  {
    key: "earnings",
    label: "Lowest price to earnings",
    read: (row: ScreenerRow) => row.valuation.priceToEarnings,
    isAscending: true,
  },
  {
    key: "year",
    label: "Best 1-year price change",
    read: (row: ScreenerRow) => row.price.yearReturn,
    isAscending: false,
  },
  {
    key: "high",
    label: "Closest to 1-year high",
    read: (row: ScreenerRow) => row.price.belowHighPercent,
    isAscending: true,
  },
] as const;

const limit = (text: string | undefined): number | null => {
  const value = Number(text);

  return text === undefined || text.trim() === "" || !Number.isFinite(value) ? null : value;
};

const passes = (value: number | null, least: number | null) => least === null || (value !== null && value >= least);

export function screen(rows: ScreenerRow[], filter: ScreenerFilter): ScreenerRow[] {
  const most = limit(filter.earnings);
  const sort = SORTS.find(({ key }) => key === filter.sort) ?? SORTS[0];

  return rows
    .filter(
      (row) =>
        passes(row.revenueGrowth, limit(filter.growth)) &&
        passes(row.netMargin, limit(filter.margin)) &&
        (most === null || (row.valuation.priceToEarnings !== null && row.valuation.priceToEarnings <= most)) &&
        (filter.trend !== "up" || (againstAverage(row.price.price, row.price.longAverage) ?? -1) > 0),
    )
    .sort((a, b) => {
      const [first, second] = [sort.read(a), sort.read(b)];

      if (first === null || second === null) {
        return Number(first === null) - Number(second === null);
      }

      return sort.isAscending ? first - second : second - first;
    });
}
