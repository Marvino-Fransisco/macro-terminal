import { asOf } from "../../../domain/feature-observations/value-objects/alignment";
import type { Histories } from "../../../domain/feature-observations/value-objects/gauge";
import type {
  IndicatorGroup,
  IndicatorNote,
} from "../../../domain/shared/value-objects/indicator-group";
import { findMetric } from "../../../domain/shared/value-objects/metric";
import { daysBefore } from "../../../domain/shared/value-objects/period-date";
import type { Point } from "../../../domain/shared/value-objects/point";
import {
  DAYS_IN_YEAR,
  MAX_YEAR_AGO_DAYS,
  TREND_DAYS,
  TREND_POINTS,
} from "../constants/history-windows";
import { METRICS } from "../constants/metrics";
import type { IndicatorGroupResponse } from "../dtos/response/indicator-group.response";
import type { IndicatorReadingResponse } from "../dtos/response/indicator-reading.response";

const toTrend = (points: readonly Point[]): Point[] => {
  const last = points.at(-1);
  const start = last && daysBefore(last.periodDate, TREND_DAYS);
  const recent = points.filter(({ periodDate }) => start !== undefined && periodDate >= start);
  const step = Math.max(1, Math.ceil(recent.length / TREND_POINTS));

  return recent.filter((_, index) => (recent.length - 1 - index) % step === 0);
};

const toIndicatorReading = (
  { code, upIs, meaning }: IndicatorNote,
  points: readonly Point[],
): IndicatorReadingResponse => {
  const latest = points.at(-1);
  const yearAgo = latest && asOf(points, daysBefore(latest.periodDate, DAYS_IN_YEAR));

  const isRecent =
    latest && yearAgo && yearAgo.periodDate >= daysBefore(latest.periodDate, MAX_YEAR_AGO_DAYS);

  return {
    ...findMetric(METRICS, code),
    latest: latest ?? null,
    previous: points.slice(0, -1).at(-1) ?? null,
    yearAgo: isRecent ? yearAgo : null,
    upIs,
    meaning,
    trend: toTrend(points),
  };
};

export const toIndicatorGroupResponse = (
  { name, indicators }: IndicatorGroup,
  histories: Histories,
): IndicatorGroupResponse => ({
  name,
  indicators: indicators.map((note) => toIndicatorReading(note, histories.get(note.code) ?? [])),
});
