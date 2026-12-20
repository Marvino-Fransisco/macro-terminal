import type { Frequency } from "../../shared/enumerations/frequency";
import { DAY_MS, HOUR_MS } from "../../shared/constants/time";
import { toPeriodDate, type PeriodDate } from "../../shared/value-objects/period-date";
import {
  DAILY_OVERLAP_DAYS,
  LEASE_MS,
  POLL_INTERVAL_HOURS,
  REFRESH_COOLDOWN_MS,
  RETRY_DELAY_MS,
} from "../constants/polling";

const after = (moment: Date, milliseconds: number) => new Date(moment.getTime() + milliseconds);

export const nextPollAt = (frequency: Frequency, now: Date) =>
  after(now, POLL_INTERVAL_HOURS[frequency] * HOUR_MS);

export const canRefresh = (lastPolledAt: Date | null, now: Date): boolean =>
  !lastPolledAt || now.getTime() - lastPolledAt.getTime() >= REFRESH_COOLDOWN_MS;

export const retryAt = (now: Date) => after(now, RETRY_DELAY_MS);

export const leaseUntil = (now: Date) => after(now, LEASE_MS);

export function pollAfterRelease(planned: Date, release: PeriodDate | undefined, now: Date): Date {
  if (!release) {
    return planned;
  }

  const releasePoll =
    release === toPeriodDate(now) ? after(now, HOUR_MS) : new Date(`${release}T00:00:00Z`);

  return releasePoll < planned ? releasePoll : planned;
}

export function dailyOverlapStart(latest: PeriodDate): PeriodDate {
  return toPeriodDate(new Date(Date.parse(latest) - DAILY_OVERLAP_DAYS * DAY_MS));
}
