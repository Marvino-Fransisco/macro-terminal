import { asOf } from "../../../domain/feature-observations/value-objects/alignment";
import type { ReactionEvent } from "../../../domain/feature-observations/value-objects/release-reaction";
import { findMetric } from "../../../domain/shared/value-objects/metric";
import { daysBefore, type PeriodDate } from "../../../domain/shared/value-objects/period-date";
import type { Point } from "../../../domain/shared/value-objects/point";
import { METRICS } from "../constants/metrics";
import {
  LONGEST_MONTH_DAYS,
  Outcome,
  RATE_CHANGE_DELAY_DAYS,
} from "../constants/release-reactions";
import type { FirstReleaseModel } from "../dtos/params/first-release.model";

const toOutcome = (change: number, up: string, flat: string, down: string): string => {
  if (change === 0) {
    return flat;
  }

  return change > 0 ? up : down;
};

export function toDataEvents(
  releases: readonly FirstReleaseModel[],
  metricCode: string,
  history: readonly Point[],
): ReactionEvent[] {
  const { decimals } = findMetric(METRICS, metricCode);
  const periods = new Map(releases.map((item) => [item.releasedOn, item.periodDate]));

  return [...periods].flatMap(([date, period]) => {
    const index = history.findIndex(({ periodDate }) => periodDate === period);
    const current = history[index];
    const previous = history[index - 1];

    if (!current || !previous || previous.periodDate < daysBefore(period, LONGEST_MONTH_DAYS)) {
      return [];
    }

    const change =
      Number(current.value.toFixed(decimals)) - Number(previous.value.toFixed(decimals));

    return [{ date, outcome: toOutcome(change, Outcome.higher, Outcome.same, Outcome.lower) }];
  });
}

export function toMeetingEvents(
  meetings: readonly PeriodDate[],
  rates: readonly Point[],
): ReactionEvent[] {
  const last = rates.at(-1)?.periodDate ?? "";

  return meetings.flatMap((date) => {
    const effective = daysBefore(date, -RATE_CHANGE_DELAY_DAYS);
    const before = asOf(rates, date);
    const after = effective <= last ? asOf(rates, effective) : undefined;

    return before && after
      ? [
          {
            date,
            outcome: toOutcome(
              after.value - before.value,
              Outcome.raised,
              Outcome.held,
              Outcome.cut,
            ),
          },
        ]
      : [];
  });
}
