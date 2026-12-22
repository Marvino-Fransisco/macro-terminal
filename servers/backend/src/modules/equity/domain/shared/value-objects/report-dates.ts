import {
  DAYS_PER_QUARTER,
  DAYS_PER_YEAR,
  QUARTERS_PER_YEAR,
  SAME_QUARTER_DAYS,
} from "../constants/periods";
import { addDays, daysBetween } from "./day";

export function resultDays(announced: readonly string[]): string[] {
  const sorted = [...new Set(announced)].sort((a, b) => b.localeCompare(a));

  return sorted.filter((day, index) => {
    const later = sorted[index - 1];

    return later === undefined || daysBetween(day, later) > SAME_QUARTER_DAYS;
  });
}

export function estimateNextReport(reported: readonly string[]): string | null {
  const sorted = resultDays(reported);
  const [latest] = sorted;
  const yearAgo = sorted[QUARTERS_PER_YEAR - 1];

  if (!latest) {
    return null;
  }

  return yearAgo ? addDays(yearAgo, DAYS_PER_YEAR) : addDays(latest, DAYS_PER_QUARTER);
}
