import { expect, test } from "bun:test";
import {
  hasSplitSince,
  summarizePrices,
} from "@/modules/equity/domain/shared/value-objects/price-summary";
import { valueShares } from "@/modules/equity/domain/shared/value-objects/share-valuation";

const bars = (closes: number[]) =>
  closes.map((close, index) => ({
    day: new Date(Date.UTC(2026, 0, 1 + index)).toISOString().slice(0, 10),
    close,
    adjustedClose: close,
    splitFactor: 1,
  }));

test("no bars give no summary", () => {
  expect(summarizePrices([])).toBeNull();
});

test("a summary reads the last close, its change and the distance from the high", () => {
  const summary = summarizePrices(bars([100, 120, 90]));

  expect(summary).toMatchObject({
    day: "2026-01-03",
    price: 90,
    changePercent: -25,
    yearHigh: 120,
    yearLow: 90,
    belowHighPercent: 25,
    shortAverage: null,
    longAverage: null,
    monthReturn: null,
    yearReturn: null,
  });
});

test("averages and returns appear once there are enough bars", () => {
  const summary = summarizePrices(bars(Array.from({ length: 253 }, (_, index) => 100 + index)));

  expect(summary?.shortAverage).toBe(327.5);
  expect(summary?.longAverage).toBe(252.5);
  expect(summary?.yearReturn).toBe(252);
  expect(summary?.monthReturn).toBeCloseTo((100 * 21) / 331, 6);
});

test("returns use adjusted closes and the price is the plain close", () => {
  const summary = summarizePrices([
    { day: "2026-01-01", close: 400, adjustedClose: 100, splitFactor: 1 },
    { day: "2026-01-02", close: 110, adjustedClose: 110, splitFactor: 4 },
  ]);

  expect(summary?.price).toBe(110);
  expect(summary?.changePercent).toBeCloseTo(10, 6);
});

test("a split after the year end is noticed", () => {
  const split = [
    { day: "2026-01-01", close: 400, adjustedClose: 100, splitFactor: 1 },
    { day: "2026-06-02", close: 110, adjustedClose: 110, splitFactor: 4 },
  ];

  expect(hasSplitSince(split, "2025-12-31")).toBe(true);
  expect(hasSplitSince(split, "2026-06-30")).toBe(false);
});

test("shares are valued against the last fiscal year", () => {
  const year = {
    start: "2025-01-01",
    end: "2025-12-31",
    values: {
      shares: 10,
      earningsPerShare: 5,
      revenue: 400,
      operatingCashFlow: 120,
      capitalSpending: 20,
    },
  };

  expect(valueShares(100, year)).toEqual({
    marketValue: 1000,
    priceToEarnings: 20,
    priceToSales: 2.5,
    cashFlowYield: 10,
  });
});

test("a loss gives no price to earnings", () => {
  const year = { start: null, end: "2025-12-31", values: { earningsPerShare: -1 } };

  expect(valueShares(100, year)).toEqual({
    marketValue: null,
    priceToEarnings: null,
    priceToSales: null,
    cashFlowYield: null,
  });
});
