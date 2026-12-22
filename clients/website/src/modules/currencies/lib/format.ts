import type { Currency, Factor, Point } from "../api/types";

type Format = Pick<Factor, "unit" | "decimals">;

export const formatNumber = (value: number, { unit, decimals }: Format) =>
  `${(Number(value.toFixed(decimals)) || 0).toFixed(decimals)}${unit.startsWith("%") ? "%" : ` ${unit}`}`;

export const formatSigned = (value: number, format: Format) => `${value > 0 ? "+" : ""}${formatNumber(value, format)}`;

export const formatPoint = (point: Point | null, format: Format) =>
  point ? formatNumber(point.value, format) : "No data";

const ANNUAL = ["growth", "current-account", "government-debt"];
const YEAR_LENGTH = 4;
const MONTH_LENGTH = 7;
const DAILY = ["policy-rate", "rate-change"];

export function formatPeriod(point: Point | null, key: string): string {
  if (!point || DAILY.includes(key)) {
    return point?.periodDate ?? "";
  }

  const isAnnual = ANNUAL.includes(key) || (key === "unemployment" && point.periodDate.endsWith("-01-01"));

  return point.periodDate.slice(0, isAnnual ? YEAR_LENGTH : MONTH_LENGTH);
}

export const currencyLabel = ({ name, currency }: Pick<Currency, "name" | "currency">) =>
  currency ? `${name} (${currency})` : name;

export const comparePath = (base: string, quote: string) =>
  `/currencies/compare?${new URLSearchParams({ base, quote }).toString()}`;
