import type { Range, Reading } from "../api/types";

const PREFIXES = ["$", "$ per barrel"];
const SUFFIXES: Record<string, string> = { "%": "%", pts: " pts", thousand: "k" };
const REGIMES = ["", "Overheating", "Goldilocks", "Stagflation", "Slowdown"];

type Format = { unit: string; decimals: number };

export function formatValue(value: number, { unit, decimals }: Format): string {
  if (unit === "regime") {
    return REGIMES[Math.round(value)] ?? "";
  }

  const rounded = Number(value.toFixed(decimals)) || 0;
  const number = rounded.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  return `${PREFIXES.includes(unit) ? "$" : ""}${number}${SUFFIXES[unit] ?? ""}`;
}

export const formatReading = (reading: Reading) =>
  reading.latest ? formatValue(reading.latest.value, reading) : "No data";

export function formatRange({ atLeast, below }: Range, format: Format): string {
  if (atLeast !== undefined && below !== undefined) {
    return `${formatValue(atLeast, format)} to ${formatValue(below, format)}`;
  }

  return atLeast === undefined ? `below ${formatValue(below ?? 0, format)}` : `${formatValue(atLeast, format)} or more`;
}

export const metricPath = (code: string) => `/macro/${encodeURIComponent(code)}`;
