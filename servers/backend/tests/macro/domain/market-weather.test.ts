import { expect, test } from "bun:test";
import { CRYPTO_WEATHER } from "@/modules/macro/application/common/constants/crypto-weather";
import { DOLLAR_WEATHER } from "@/modules/macro/application/common/constants/dollar-weather";
import { GOLD_WEATHER } from "@/modules/macro/application/common/constants/gold-weather";
import { OIL_WEATHER } from "@/modules/macro/application/common/constants/oil-weather";
import { createGetPriceMovesHandler } from "@/modules/macro/application/series/queries/get-price-moves.handler";
import { createGetMarketWeatherHandler } from "@/modules/macro/application/feature-observations/queries/get-market-weather.handler";
import { readGauge } from "@/modules/macro/domain/feature-observations/value-objects/gauge";
import { readRateMoves } from "@/modules/macro/domain/feature-observations/value-objects/rate-moves";
import { createPeriodDate } from "@/modules/macro/domain/shared/value-objects/period-date";
import { createPoint } from "@/modules/macro/domain/shared/value-objects/point";

const today = createPeriodDate("2026-12-22");

const move = (before: number, now: number) => [
  createPoint("2026-09-01", before),
  createPoint("2026-12-18", now),
];

const votesOf = (result: ReturnType<typeof readGauge>) =>
  Object.fromEntries(result.readings.map(({ part, vote }) => [part.key, vote]));

test("falling real yields, rising inflation hopes and fear read as a tailwind for gold", () => {
  const result = readGauge(
    GOLD_WEATHER,
    new Map([
      ["YIELD_REAL_10Y", move(1, 0.3)],
      ["BREAKEVEN_10Y", move(2.2, 2.5)],
      ["EQUITY_VOLATILITY", move(30, 30)],
    ]),
    today,
  );

  expect(votesOf(result)).toEqual({
    "real-yield": 1,
    "real-yield-change": 1,
    "dollar-trend": null,
    "inflation-expectations": 1,
    fear: 1,
  });

  expect(result.score).toBe(100);
  expect(result.band?.label).toBe("Tailwind");
});

test("the same real yields read the other way for the dollar", () => {
  const result = readGauge(
    DOLLAR_WEATHER,
    new Map([
      ["YIELD_REAL_10Y", move(1, 0.3)],
      ["YIELD_2Y", move(4, 3.5)],
      ["POLICY_RATE", move(4, 3.5)],
      ["POLICY_RATE_ECB", move(3.25, 3.25)],
      ["EQUITY_VOLATILITY", move(12, 12)],
    ]),
    today,
  );

  expect(votesOf(result)).toEqual({
    "short-yield-change": -1,
    "rate-gap": -1,
    "real-yield": -1,
    fear: -1,
    trend: null,
  });

  expect(result.readings[1]?.point?.value).toBeCloseTo(0.25);
  expect(result.band?.label).toBe("Headwind");
});

test("an unknown market is refused and a known one asks for its codes once", async () => {
  const asked: string[][] = [];

  const handler = createGetMarketWeatherHandler(
    {
      executeAsync: async ({ codes }) => {
        asked.push([...codes]);

        return [];
      },
    },
    { now: () => new Date("2026-12-22T00:00:00Z") },
  );

  await expect(handler.handleAsync("silver")).rejects.toThrow("Macro.MarketNotFound");
  expect((await handler.handleAsync("dollar")).score).toBeNull();

  expect(asked).toEqual([
    [
      "YIELD_2Y",
      "POLICY_RATE",
      "POLICY_RATE_ECB",
      "YIELD_REAL_10Y",
      "EQUITY_VOLATILITY",
      "DOLLAR_INDEX_DXY",
    ],
  ]);
});

test("rate moves compare the last value with earlier days", () => {
  const moves = readRateMoves([
    createPoint("2025-12-18", 1),
    createPoint("2026-11-18", 1.1),
    createPoint("2026-12-17", 1.2),
    createPoint("2026-12-18", 1.26),
  ]);

  expect(moves?.latest.value).toBe(1.26);
  expect(moves?.dayChange).toBeCloseTo(5);
  expect(moves?.monthChange).toBeCloseTo((100 * 0.16) / 1.1);
  expect(moves?.yearChange).toBeCloseTo(26);
  expect(moves?.againstAverage).toBeNull();
  expect(readRateMoves([])).toBeNull();
});

test("a history shorter than the window gives no change for it", () => {
  const moves = readRateMoves([createPoint("2026-12-01", 1), createPoint("2026-12-18", 1.1)]);

  expect(moves?.quarterChange).toBeNull();
  expect(moves?.yearChange).toBeNull();
  expect(moves?.dayChange).toBeCloseTo(10);
});

const steady = (count: number, value: number, last: number) =>
  Array.from({ length: count }, (_, index) =>
    createPoint(
      new Date(Date.UTC(2026, 11, 18) - (count - 1 - index) * 7 * 86_400_000)
        .toISOString()
        .slice(0, 10),
      index === count - 1 ? last : value,
    ),
  );

test("busy factories and rising copper help oil, a strong dollar hurts it", () => {
  const result = readGauge(
    OIL_WEATHER,
    new Map([
      ["INDUSTRIAL_PRODUCTION:yoy", move(2.5, 2.5)],
      ["COPPER_PRICE", steady(12, 100, 120)],
      ["OIL_WTI", steady(200, 70, 80)],
      ["EQUITY_VOLATILITY", move(30, 30)],
    ]),
    today,
  );

  expect(votesOf(result)).toEqual({
    trend: 1,
    factories: 1,
    copper: 1,
    "dollar-trend": null,
    fear: -1,
  });

  expect(result.band?.label).toBe("Tailwind");
});

test("drained liquidity and tight money read as a headwind for bitcoin", () => {
  const result = readGauge(
    CRYPTO_WEATHER,
    new Map([
      ["NET_LIQUIDITY", steady(26, 100, 90)],
      ["YIELD_REAL_10Y", move(1.5, 2)],
      ["FINANCIAL_CONDITIONS", move(0.2, 0.2)],
      ["BITCOIN", steady(200, 100_000, 70_000)],
    ]),
    today,
  );

  expect(votesOf(result)).toEqual({
    liquidity: -1,
    "real-yield-change": -1,
    "dollar-trend": null,
    conditions: -1,
    tech: null,
    trend: -1,
  });

  expect(result.score).toBe(-100);
});

test("price moves are read by group and an unknown group is refused", async () => {
  const handler = createGetPriceMovesHandler(
    {
      executeAsync: async ({ codes }) =>
        codes.includes("BITCOIN")
          ? [
              { code: "BITCOIN", ...createPoint("2026-12-17", 100_000) },
              { code: "BITCOIN", ...createPoint("2026-12-18", 110_000) },
            ]
          : [],
    },
    { now: () => new Date("2026-12-22T00:00:00Z") },
  );

  const [bitcoin, ethereum] = await handler.handleAsync("crypto");

  expect(bitcoin).toMatchObject({ name: "Bitcoin", value: 110_000, periodDate: "2026-12-18" });
  expect(bitcoin?.dayChange).toBeCloseTo(10);
  expect(ethereum).toMatchObject({ name: "Ethereum", value: null, dayChange: null });
  await expect(handler.handleAsync("stamps")).rejects.toThrow("Macro.MarketNotFound");
});
