import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { FeatureError } from "../errors/feature.error";
import type { Frequency } from "../../shared/value-objects/frequency";
import type { Point } from "../../shared/value-objects/point";
import type { PeriodDate } from "../../shared/value-objects/period-date";
import type { Vintage } from "./vintage";
import { asOf, lagged, sortedPoints } from "./alignment";

export function growth(input: readonly Point[], frequency: Frequency, lag: number, annualize = false): Point[] {
  if (!Number.isInteger(lag) || lag < 1) {throw new ErrorException(FeatureError.invalidLag);}
  const p = frequency === "monthly" ? 12 : frequency === "quarterly" ? 4 : frequency === "annual" ? 1 : undefined;
  if (annualize && !p) {throw new ErrorException(FeatureError.notAnnualizable);}
  const points = sortedPoints(input);
  return points.flatMap((point) => {
    const previous = lagged(points, point, frequency, lag);
    if (!previous || previous.value === 0) {return [];}
    const ratio = point.value / previous.value;
    if (annualize && ratio <= 0) {return [];}
    const value = (annualize ? ratio ** (p! / lag) - 1 : ratio - 1) * 100;
    return Number.isFinite(value) ? [{ periodDate: point.periodDate, value }] : [];
  });
}

export function yoy(input: readonly Point[], frequency: Frequency): Point[] {
  if (frequency === "monthly") {return growth(input, frequency, 12);}
  if (frequency === "quarterly") {return growth(input, frequency, 4);}
  if (frequency === "annual") {return growth(input, frequency, 1);}
  const points = sortedPoints(input);
  return points.flatMap((point) => {
    const date = new Date(Date.parse(point.periodDate) - 365 * 86400_000).toISOString().slice(0, 10);
    const previous = asOf(points, date);
    if (!previous || previous.value === 0) {return [];}
    const value = (point.value / previous.value - 1) * 100;
    return Number.isFinite(value) ? [{ periodDate: point.periodDate, value }] : [];
  });
}

export function difference(input: readonly Point[], frequency: Frequency, lag = 1): Point[] {
  if (!Number.isInteger(lag) || lag < 1) {throw new ErrorException(FeatureError.invalidLag);}
  const points = sortedPoints(input);
  return points.flatMap((point) => {
    const previous = lagged(points, point, frequency, lag);
    return previous ? [{ periodDate: point.periodDate, value: point.value - previous.value }] : [];
  });
}

export function revisions(vintages: readonly Vintage[], asOfDate?: PeriodDate): Point[] {
  const groups = new Map<PeriodDate, Vintage[]>();
  for (const vintage of vintages) {
    if (!asOfDate || vintage.realtimeStart <= asOfDate) {
      groups.set(vintage.periodDate, [...(groups.get(vintage.periodDate) ?? []), vintage]);
    }
  }
  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([periodDate, rows]) => {
      const ordered = rows.toSorted((a, b) => a.realtimeStart.localeCompare(b.realtimeStart));
      return { periodDate, value: ordered.at(-1)!.value - ordered[0]!.value };
    });
}
