import { expect, test } from "bun:test";
import { findEconomy } from "@/modules/macro/domain/countries/value-objects/economy";
import type {
  EconomyReadings,
  ReadingKey,
} from "@/modules/macro/domain/countries/value-objects/economy-metric";
import { pairVerdict } from "@/modules/macro/domain/countries/value-objects/pair-verdict";
import { scoreEconomy } from "@/modules/macro/domain/countries/value-objects/strength";
import { createPoint } from "@/modules/macro/domain/shared/value-objects/point";

const readings = (values: Partial<Record<ReadingKey, number>>): EconomyReadings =>
  Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, createPoint("2026-12-01", value)]),
  );

const strong = readings({
  rate: 5,
  earlierRate: 4,
  inflation: 2,
  growth: 3,
  currentAccount: 4,
});

const weak = readings({
  rate: 1,
  earlierRate: 2,
  inflation: 6,
  growth: 0,
  currentAccount: -4,
});

const middle = readings({
  rate: 3,
  earlierRate: 3,
  inflation: 3,
  growth: 1,
  currentAccount: 0,
});

const universe = [strong, weak, middle, middle, middle];

test("a high real rate, rising rates and growth beat the rest", () => {
  const [best, average, worst] = [strong, middle, weak].map(
    (item) => scoreEconomy(item, universe).score,
  );

  expect([best, average, worst]).toEqual([90, 50, 10]);
});

test("a high rate eaten by inflation loses its real-rate advantage", () => {
  const inflated = readings({
    ...{ rate: 36, earlierRate: 36, growth: 1, currentAccount: 0 },
    inflation: 40,
  });

  const { factors } = scoreEconomy(inflated, [...universe, inflated]);
  const percentile = (key: string) => factors.find(({ metric }) => metric.key === key)!.percentile!;

  expect(percentile("policy-rate")).toBeGreaterThan(90);
  expect(percentile("real-rate")).toBeLessThan(30);
});

test("a country without a policy rate gets no score", () => {
  expect(scoreEconomy(readings({ growth: 9, currentAccount: 9 }), universe).score).toBeNull();
});

test("a comparison needs enough economies", () => {
  expect(scoreEconomy(strong, [strong, weak]).score).toBeNull();
});

test("euro members use the rate of the euro area", () => {
  expect(findEconomy("DEU")).toEqual({
    iso3: "DEU",
    currency: "EUR",
    rateIso3: "EMU",
    isMajor: true,
    peg: null,
  });

  expect(findEconomy("VNM").currency).toBeNull();
});

test("a verdict names the stronger side and how sure it is", () => {
  const usa = findEconomy("USA");
  const germany = findEconomy("DEU");

  const verdictOf = (base: number | null, quote: number | null) =>
    pairVerdict({ economy: usa, score: base }, { economy: germany, score: quote });

  expect(verdictOf(70, 45)).toMatchObject({ edge: "base", strength: "clear", gap: 25 });
  expect(verdictOf(45, 55)).toMatchObject({ edge: "quote", strength: "slight", gap: -10 });
  expect(verdictOf(50, 59)).toMatchObject({ edge: "even", strength: "none" });
  expect(verdictOf(null, 59)).toMatchObject({ edge: "unknown", gap: null });
});

test("two euro countries have no exchange rate between them", () => {
  const verdict = pairVerdict(
    { economy: findEconomy("DEU"), score: 80 },
    { economy: findEconomy("FRA"), score: 20 },
  );

  expect(verdict).toMatchObject({ edge: "unknown", isSameCurrency: true });
});
