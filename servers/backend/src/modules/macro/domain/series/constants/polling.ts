import type { Frequency } from "../../shared/enumerations/frequency";

export const POLL_INTERVAL_HOURS: Readonly<Record<Frequency, number>> = {
  daily: 6,
  weekly: 12,
  monthly: 24,
  quarterly: 24,
  annual: 168,
  irregular: 6,
};
export const RETRY_DELAY_MS = 900_000;
export const REFRESH_COOLDOWN_MS = 3_600_000;
export const LEASE_MS = 1_800_000;
export const DAILY_OVERLAP_DAYS = 30;
