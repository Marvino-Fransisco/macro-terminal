import { PERCENT } from "../constants/periods";
import {
  LONG_AVERAGE_BARS,
  MONTH_BARS,
  QUARTER_BARS,
  SHORT_AVERAGE_BARS,
  YEAR_BARS,
} from "../constants/prices";
import type { PriceBar } from "./price-bar";

export type PriceSummary = {
  readonly day: string;
  readonly price: number;
  readonly changePercent: number | null;
  readonly shortAverage: number | null;
  readonly longAverage: number | null;
  readonly yearHigh: number;
  readonly yearLow: number;
  readonly belowHighPercent: number;
  readonly monthReturn: number | null;
  readonly quarterReturn: number | null;
  readonly yearReturn: number | null;
};

const change = (now: number, before: number | undefined): number | null =>
  before === undefined || before <= 0 ? null : (PERCENT * (now - before)) / before;

export function summarizePrices(bars: readonly PriceBar[]): PriceSummary | null {
  const closes = bars.map(({ adjustedClose }) => adjustedClose);
  const last = bars.at(-1);
  const now = closes.at(-1);

  if (last === undefined || now === undefined) {
    return null;
  }

  const average = (count: number): number | null =>
    closes.length < count
      ? null
      : closes.slice(-count).reduce((sum, value) => sum + value, 0) / count;

  const back = (count: number): number | null => change(now, closes.at(-1 - count));
  const year = closes.slice(-YEAR_BARS);
  const yearHigh = Math.max(...year);

  return {
    day: last.day,
    price: last.close,
    changePercent: back(1),
    shortAverage: average(SHORT_AVERAGE_BARS),
    longAverage: average(LONG_AVERAGE_BARS),
    yearHigh,
    yearLow: Math.min(...year),
    belowHighPercent: (PERCENT * (yearHigh - now)) / yearHigh,
    monthReturn: back(MONTH_BARS),
    quarterReturn: back(QUARTER_BARS),
    yearReturn: closes.length > YEAR_BARS ? back(YEAR_BARS) : null,
  };
}

export const hasSplitSince = (bars: readonly PriceBar[], day: string): boolean =>
  bars.some((bar) => bar.day > day && bar.splitFactor !== 1);
