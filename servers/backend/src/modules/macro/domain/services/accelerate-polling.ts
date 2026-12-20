import type { ReleaseEvent } from "../release-events/release-event.entity";
import { rescheduleSeries, type Series } from "../series/series.entity";
import { toPeriodDate } from "../shared/value-objects/period-date";

export function acceleratePolling(
  releases: readonly ReleaseEvent[],
  series: readonly Series[],
  now: Date,
): Series[] {
  const today = toPeriodDate(now);

  return series.flatMap((item) => {
    const upcoming = releases
      .filter(
        (release) =>
          release.provider === item.provider &&
          release.releaseId === item.providerReleaseId &&
          release.scheduledDate >= today,
      )
      .map((release) => Math.max(now.getTime(), Date.parse(release.scheduledDate)));

    const earliest = new Date(Math.min(...upcoming));

    return upcoming.length === 0 || item.nextPollAt < earliest
      ? []
      : [rescheduleSeries(item, earliest, now)];
  });
}
