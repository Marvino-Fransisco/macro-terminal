import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { FeatureError } from "../errors/feature.error";
import { DAYS_PER_YEAR, PERIODS_PER_YEAR } from "../../shared/constants/periods";
import { DAY_MS, ISO_DATE_LENGTH } from "../../shared/constants/time";
import type { Frequency } from "../../shared/enumerations/frequency";
import type { PeriodDate } from "../../shared/value-objects/period-date";
import type { Point } from "../../shared/value-objects/point";
import { PERCENT } from "../constants/feature-parameters";
import { asOf, lagged, sortedPoints } from "./alignment";
import type { Vintage } from "./vintage";

function percentChange(current: Point, previous: Point | undefined, annualPower?: number): Point[] {
  if (!previous || previous.value === 0) {
    return [];
  }

  const ratio = current.value / previous.value;

  if (annualPower !== undefined && ratio <= 0) {
    return [];
  }

  const value = (ratio ** (annualPower ?? 1) - 1) * PERCENT;

  return Number.isFinite(value) ? [{ periodDate: current.periodDate, value }] : [];
}

function requireLag(lag: number): void {
  if (!Number.isInteger(lag) || lag < 1) {
    throw new ErrorException(FeatureError.invalidLag);
  }
}

export function growth(
  input: readonly Point[],
  frequency: Frequency,
  lag: number,
  annualize = false,
): Point[] {
  requireLag(lag);

  const periods = PERIODS_PER_YEAR[frequency];

  if (annualize && periods === undefined) {
    throw new ErrorException(FeatureError.notAnnualizable);
  }

  const annualPower = annualize && periods !== undefined ? periods / lag : undefined;
  const points = sortedPoints(input);

  return points.flatMap((point) =>
    percentChange(point, lagged(points, point, frequency, lag), annualPower),
  );
}

export function yoy(input: readonly Point[], frequency: Frequency): Point[] {
  const periods = PERIODS_PER_YEAR[frequency];

  if (periods !== undefined) {
    return growth(input, frequency, periods);
  }

  const points = sortedPoints(input);

  return points.flatMap((point) => {
    const yearAgo = new Date(Date.parse(point.periodDate) - DAYS_PER_YEAR * DAY_MS)
      .toISOString()
      .slice(0, ISO_DATE_LENGTH);

    return percentChange(point, asOf(points, yearAgo));
  });
}

export function difference(input: readonly Point[], frequency: Frequency, lag = 1): Point[] {
  requireLag(lag);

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
