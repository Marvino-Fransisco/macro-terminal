import type { Earnings } from "../api/types";

const LAST = "9999";

export const byNextResults = (rows: Earnings[]) =>
  rows.toSorted((a, b) => (a.estimatedNext ?? LAST).localeCompare(b.estimatedNext ?? LAST));
