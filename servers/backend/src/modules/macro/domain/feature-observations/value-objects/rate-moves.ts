import { daysBefore } from "../../shared/value-objects/period-date";
import type { Point } from "../../shared/value-objects/point";
import { PERCENT } from "../constants/feature-parameters";
import {
  MONTH_DAYS,
  QUARTER_DAYS,
  TREND_OBSERVATIONS,
  YEAR_DAYS,
} from "../constants/move-parameters";
import { asOf, sortedPoints } from "./alignment";
import { mean } from "./rolling";

export type RateMoves = {
  readonly latest: Point;
  readonly dayChange: number | null;
  readonly monthChange: number | null;
  readonly quarterChange: number | null;
  readonly yearChange: number | null;
  readonly againstAverage: number | null;
};

const change = (now: number, before: number | undefined): number | null =>
  before === undefined || before <= 0 ? null : PERCENT * (now / before - 1);

export function readRateMoves(history: readonly Point[]): RateMoves | null {
  const points = sortedPoints(history);
  const latest = points.at(-1);

  if (!latest) {
    return null;
  }

  const first = points[0]?.periodDate ?? latest.periodDate;

  const back = (days: number): number | null => {
    const date = daysBefore(latest.periodDate, days);

    return date < first ? null : change(latest.value, asOf(points, date)?.value);
  };

  const window = points.slice(-TREND_OBSERVATIONS).map(({ value }) => value);
  const previous = points.length > 1 ? points[points.length - 1 - 1] : undefined;

  return {
    latest,
    dayChange: change(latest.value, previous?.value),
    monthChange: back(MONTH_DAYS),
    quarterChange: back(QUARTER_DAYS),
    yearChange: back(YEAR_DAYS),
    againstAverage: window.length < TREND_OBSERVATIONS ? null : change(latest.value, mean(window)),
  };
}
