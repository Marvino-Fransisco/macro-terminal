import type { Frequency } from "../enumerations/frequency";

export const MONTHS_PER_QUARTER = 3;
export const DAYS_PER_YEAR = 365;
export const PERIODS_PER_YEAR: Readonly<Partial<Record<Frequency, number>>> = {
  monthly: 12,
  quarterly: 4,
  annual: 1,
};
export const MONTHS_PER_PERIOD: Readonly<Partial<Record<Frequency, number>>> = {
  monthly: 1,
  quarterly: 3,
  annual: 12,
};
export const DAYS_PER_PERIOD: Readonly<Partial<Record<Frequency, number>>> = { weekly: 7 };
