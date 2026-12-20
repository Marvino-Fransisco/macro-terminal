import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { MacroError } from "../errors/macro.error";
import { createPeriodDate, type PeriodDate } from "./period-date";
import type { Point } from "./point";

export type PeriodRange = {
  readonly from?: PeriodDate;
  readonly to?: PeriodDate;
};

export function createPeriodRange(from?: string, to?: string): PeriodRange {
  const range: PeriodRange = {
    ...(from ? { from: createPeriodDate(from) } : {}),
    ...(to ? { to: createPeriodDate(to) } : {}),
  };

  if (range.from && range.to && range.from > range.to) {
    throw new ErrorException(MacroError.invalidRange);
  }

  return range;
}

export function pointsWithin(points: readonly Point[], range: PeriodRange): Point[] {
  return points.filter(
    (point) =>
      (!range.from || point.periodDate >= range.from) &&
      (!range.to || point.periodDate <= range.to),
  );
}
