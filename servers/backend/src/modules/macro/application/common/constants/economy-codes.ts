import type { ReadingKey } from "../../../domain/countries/value-objects/economy-metric";
import { MetricCode } from "./metric-codes";

export type ReadingSource = {
  readonly key: Exclude<ReadingKey, "earlierRate">;
  readonly code: string;
  readonly maxAgeDays: number;
};

const FRESH_RATE_DAYS = 120;
const FRESH_MONTHLY_DAYS = 400;
const FRESH_ANNUAL_DAYS = 1200;

export const RATE_CODE = MetricCode.centralBankRate;

export const READING_SOURCES: readonly ReadingSource[] = [
  { key: "rate", code: RATE_CODE, maxAgeDays: FRESH_RATE_DAYS },
  { key: "inflation", code: MetricCode.cpiInflationYoy, maxAgeDays: FRESH_MONTHLY_DAYS },
  { key: "yield", code: MetricCode.govYield10y, maxAgeDays: FRESH_MONTHLY_DAYS },
  { key: "unemployment", code: MetricCode.unemploymentRate, maxAgeDays: FRESH_ANNUAL_DAYS },
  { key: "growth", code: MetricCode.gdpRealGrowth, maxAgeDays: FRESH_ANNUAL_DAYS },
  { key: "currentAccount", code: MetricCode.currentAccountToGdp, maxAgeDays: FRESH_ANNUAL_DAYS },
  { key: "debt", code: MetricCode.govDebtToGdp, maxAgeDays: FRESH_ANNUAL_DAYS },
];

export const READING_CODES = READING_SOURCES.map(({ code }) => code);
