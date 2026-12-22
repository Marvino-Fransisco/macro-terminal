import type { Range, Reading } from "../api/types";

const SUFFIXES: Record<string, string> = { "%": "%", pts: " pts", thousand: "k", "$ billion": " bn" };
const MILLIONS = "$ million";
const MILLIONS_PER_BILLION = 1000;
const REGIMES = ["", "Overheating", "Goldilocks", "Stagflation", "Slowdown"];

type Format = { unit: string; decimals: number };

export function formatValue(value: number, { unit, decimals }: Format): string {
  if (unit === "regime") {
    return REGIMES[Math.round(value)] ?? "";
  }

  if (unit === MILLIONS) {
    return formatValue(value / MILLIONS_PER_BILLION, { unit: "$ billion", decimals: 1 });
  }

  const rounded = Number(value.toFixed(decimals)) || 0;

  const number = Math.abs(rounded).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return `${rounded < 0 ? "-" : ""}${unit.startsWith("$") ? "$" : ""}${number}${SUFFIXES[unit] ?? ""}`;
}

export const formatSigned = (value: number, format: Format) => {
  const text = formatValue(value, format);

  return value > 0 && /[1-9]/.test(text) ? `+${text}` : text;
};

export const formatReading = (reading: Reading) =>
  reading.latest ? formatValue(reading.latest.value, reading) : "No data";

export function formatRange({ atLeast, below }: Range, format: Format): string {
  if (atLeast !== undefined && below !== undefined) {
    return `${formatValue(atLeast, format)} to ${formatValue(below, format)}`;
  }

  return atLeast === undefined ? `below ${formatValue(below ?? 0, format)}` : `${formatValue(atLeast, format)} or more`;
}

export const metricPath = (code: string) => `/macro/${encodeURIComponent(code)}`;
