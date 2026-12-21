export const RANGES = {
  "1y": { label: "1 year", years: 1 },
  "5y": { label: "5 years", years: 5 },
  "10y": { label: "10 years", years: 10 },
  all: { label: "All", years: undefined },
} as const;

export type RangeKey = keyof typeof RANGES;

export const toRange = (value: string | undefined): RangeKey => (value && value in RANGES ? (value as RangeKey) : "5y");

export function rangeStart(range: RangeKey, now: Date): string | undefined {
  const { years } = RANGES[range];

  if (years === undefined) {
    return undefined;
  }

  const start = new Date(now);

  start.setUTCFullYear(start.getUTCFullYear() - years);

  return start.toISOString().slice(0, 10);
}
