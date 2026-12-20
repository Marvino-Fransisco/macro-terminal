import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { MacroError } from "../errors/macro.error";
import { createPeriodDate, type PeriodDate } from "./period-date";

export type Point = {
  periodDate: PeriodDate;
  value: number;
};

export function createPoint(periodDate: string, value: number): Point {
  if (!Number.isFinite(value)) {
    throw new ErrorException(MacroError.invalidPoint).with({ value });
  }

  return { periodDate: createPeriodDate(periodDate), value };
}

export function toPoint({ periodDate, value }: Point): Point {
  return { periodDate, value };
}

export function normalizePoints(points: readonly Point[]): Point[] {
  const unique = new Map<PeriodDate, Point>();

  for (const point of points) {
    const valid = createPoint(point.periodDate, point.value);
    const previous = unique.get(valid.periodDate);

    if (previous && previous.value !== valid.value) {
      throw new ErrorException(MacroError.conflictingValues).with({ period: valid.periodDate });
    }

    unique.set(valid.periodDate, valid);
  }

  return [...unique.values()].sort((a, b) => a.periodDate.localeCompare(b.periodDate));
}
