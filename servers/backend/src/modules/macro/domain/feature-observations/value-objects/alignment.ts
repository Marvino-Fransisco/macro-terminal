import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { FeatureError } from "../errors/feature.error";
import {
  DAYS_PER_PERIOD,
  MONTHS_PER_PERIOD,
  MONTHS_PER_QUARTER,
} from "../../shared/constants/periods";
import {
  ISO_DATE_LENGTH,
  ISO_MONTH_LENGTH,
  ISO_MONTH_START,
  ISO_YEAR_LENGTH,
} from "../../shared/constants/time";
import type { Frequency } from "../../shared/enumerations/frequency";
import type { Point } from "../../shared/value-objects/point";

export function sortedPoints(points: readonly Point[]): Point[] {
  const sorted = [...points].sort((a, b) => a.periodDate.localeCompare(b.periodDate));

  sorted.forEach((point, index) => {
    if (!Number.isFinite(point.value)) {
      throw new ErrorException(FeatureError.nonFiniteInput);
    }

    if (sorted[index - 1]?.periodDate === point.periodDate) {
      throw new ErrorException(FeatureError.duplicatePeriod);
    }
  });

  return sorted;
}

export function asOf(points: readonly Point[], date: string): Point | undefined {
  let low = 0;
  let high = points.length - 1;
  let result: Point | undefined;

  while (low <= high) {
    const middle = (low + high) >>> 1;
    const point = points[middle]!;

    if (point.periodDate <= date) {
      result = point;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }

  return result;
}

export function periodKey(date: string, frequency: Frequency): string {
  const year = date.slice(0, ISO_YEAR_LENGTH);

  switch (frequency) {
    case "annual":
      return year;
    case "quarterly":
      return `${year}-Q${Math.ceil(Number(date.slice(ISO_MONTH_START, ISO_MONTH_LENGTH)) / MONTHS_PER_QUARTER)}`;
    case "monthly":
      return date.slice(0, ISO_MONTH_LENGTH);
    default:
      return date;
  }
}

export function lagDate(date: string, frequency: Frequency, periods: number): string {
  const result = new Date(`${date}T00:00:00Z`);
  const months = MONTHS_PER_PERIOD[frequency];

  if (months === undefined) {
    result.setUTCDate(result.getUTCDate() - periods * (DAYS_PER_PERIOD[frequency] ?? 1));
  } else {
    result.setUTCDate(1);
    result.setUTCMonth(result.getUTCMonth() - periods * months);
  }

  return result.toISOString().slice(0, ISO_DATE_LENGTH);
}

export function lagged(
  points: readonly Point[],
  point: Point,
  frequency: Frequency,
  periods: number,
): Point | undefined {
  const date = lagDate(point.periodDate, frequency, periods);

  if (MONTHS_PER_PERIOD[frequency] === undefined) {
    return asOf(points, date);
  }

  const candidate = asOf(points, `${date.slice(0, ISO_MONTH_LENGTH)}-31`);

  return candidate && periodKey(candidate.periodDate, frequency) === periodKey(date, frequency)
    ? candidate
    : undefined;
}
