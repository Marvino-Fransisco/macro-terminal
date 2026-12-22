import { expect, test } from "bun:test";
import { MARKET_MOOD } from "@/modules/macro/application/common/constants/market-mood";
import { VALUATION } from "@/modules/macro/application/common/constants/valuation";
import { sourceIndicators } from "@/modules/macro/domain/feature-observations/value-objects/country-features";
import { readGauge } from "@/modules/macro/domain/feature-observations/value-objects/gauge";
import { sectorBreadth } from "@/modules/macro/domain/feature-observations/value-objects/sector-study";
import { createPeriodDate } from "@/modules/macro/domain/shared/value-objects/period-date";
import { createPoint } from "@/modules/macro/domain/shared/value-objects/point";

const today = createPeriodDate("2026-12-22");

const flat = (value: number) => [
  createPoint("2026-07-01", value),
  createPoint("2026-12-18", value),
];

test("high share values, thin profits and high yields read as expensive", () => {
  const result = readGauge(
    VALUATION,
    new Map([
      ["EQUITY_VALUE_TO_GDP", flat(260)],
      ["PROFIT_YIELD", flat(3.5)],
      ["YIELD_10Y", flat(4.5)],
      ["YIELD_REAL_10Y", flat(2.2)],
    ]),
    today,
  );

  expect(result.readings.map(({ part, vote }) => [part.key, vote])).toEqual([
    ["value-to-gdp", -1],
    ["profit-yield", -1],
    ["premium", -1],
    ["real-yield", -1],
  ]);

  expect(result.readings[2]?.point?.value).toBeCloseTo(-1);
  expect(result.score).toBe(-100);
  expect(result.band?.label).toBe("Expensive");
});

test("a deep fall from the high with a jump in the VIX reads as fear", () => {
  const prices = [createPoint("2026-03-02", 100), createPoint("2026-12-18", 85)];

  const result = readGauge(
    MARKET_MOOD,
    new Map([
      ["EQUITY_VOLATILITY", flat(32)],
      ["EQUITY_VOLATILITY_3M", flat(29)],
      ["SP500_INDEX", prices],
      ["CREDIT_SPREAD_HY", [createPoint("2026-09-01", 3), createPoint("2026-12-18", 4.5)]],
      ["FINANCIAL_STRESS", flat(1.5)],
    ]),
    today,
  );

  const votes = Object.fromEntries(result.readings.map(({ part, vote }) => [part.key, vote]));

  expect(votes).toEqual({ vix: -1, term: -1, drawdown: -1, trend: null, credit: -1, stress: -1 });

  expect(result.readings.find(({ part }) => part.key === "drawdown")?.point?.value).toBeCloseTo(
    -15,
  );

  expect(result.band?.label).toBe("Extreme fear");
});

test("breadth counts the sectors that rose and that beat the market", () => {
  const months = [
    { month: "2026-07", market: 9, returns: { A: 9, B: 9, C: 9 } },
    { month: "2026-08", market: 1, returns: { A: 2, B: -1, C: 0 } },
    { month: "2026-09", market: 1, returns: { A: 2, B: -1, C: 1 } },
    { month: "2026-10", market: 1, returns: { A: 2, B: -1 } },
  ];

  expect(sectorBreadth(months, ["A", "B", "C", "D"], 3)).toEqual({
    month: "2026-10",
    months: 3,
    rising: 1,
    beating: 1,
    total: 2,
  });

  expect(sectorBreadth([], ["A"], 3)).toBeNull();
});

test("a number is traced back to the series it is made from", () => {
  expect(sourceIndicators("CPI_HEADLINE:yoy")).toEqual(["CPI_HEADLINE"]);
  expect(sourceIndicators("UNEMPLOYMENT_RATE")).toEqual(["UNEMPLOYMENT_RATE"]);
  expect(sourceIndicators("MISERY_INDEX").sort()).toEqual(["CPI_HEADLINE", "UNEMPLOYMENT_RATE"]);

  expect(sourceIndicators("PROFIT_YIELD").sort()).toEqual([
    "CORPORATE_PROFITS",
    "EQUITY_MARKET_VALUE",
  ]);
});
