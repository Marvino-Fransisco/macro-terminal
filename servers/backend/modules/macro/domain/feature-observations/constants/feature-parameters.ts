import type { Frequency } from "../../shared/enumerations/frequency";

type Change = { readonly lag: number; readonly annualize?: boolean };

export const PERCENT = 100;
export const MAX_WINDOW = 10_000;
export const MIN_SAMPLE = 2;
export const MIN_COUNTRIES = 2;
export const TIE_SHARE = 0.5;
export const FIRST_PERCENTILE = 50;
export const SAHM_AVERAGE_LAGS = 2;
export const SAHM_LOOKBACK_MONTHS = 12;
export const SAHM_THRESHOLD = 0.5;
export const PAYROLLS_WINDOW = 3;
export const IMPULSE_LAG = 3;
export const NEUTRAL_RATE = 2;
export const INFLATION_TARGET = 2;
export const TAYLOR_WEIGHT = 0.5;
export const REGIMES = {
  growthUpInflationUp: 1,
  growthUpInflationDown: 2,
  growthDownInflationUp: 3,
  growthDownInflationDown: 4,
} as const;
export const CHANGES: Readonly<Partial<Record<Frequency, Readonly<Record<string, Change>>>>> = {
  monthly: { mom: { lag: 1 }, ann_3m: { lag: 3, annualize: true }, ann_6m: { lag: 6, annualize: true } },
  quarterly: { qoq: { lag: 1 }, qoq_ann: { lag: 1, annualize: true } },
};
