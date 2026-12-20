import { expect, test } from "bun:test";
import { SIGNALS } from "@/modules/macro/application/common/constants/signals";
import { OUTLOOKS } from "@/modules/macro/application/common/constants/outlooks";
import { TILT_RULES } from "@/modules/macro/application/common/constants/tilt-rules";
import { computeCountryFeatures } from "@/modules/macro/domain/feature-observations/value-objects/country-features";
import {
  dollarIndex,
  taylorRateFromUnemployment,
} from "@/modules/macro/domain/feature-observations/value-objects/composites";
import { canRefresh } from "@/modules/macro/domain/series/value-objects/polling";
import { evaluateConditions } from "@/modules/macro/domain/shared/value-objects/condition";
import { currentBranch } from "@/modules/macro/domain/shared/value-objects/outlook";
import { createPoint, type Point } from "@/modules/macro/domain/shared/value-objects/point";
import { currentBand } from "@/modules/macro/domain/shared/value-objects/signal";
import { marketTilt } from "@/modules/macro/domain/shared/value-objects/tilt";
import { toTerminalResponse } from "@/modules/macro/application/common/mappers/terminal.mapper";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";

const latest = (values: Record<string, number>) =>
  new Map<string, Point>(
    Object.entries(values).map(([code, value]) => [code, createPoint("2026-11-01", value)]),
  );

const bandOf = (code: string, value: number) =>
  currentBand(SIGNALS.find((signal) => signal.code === code)!.bands, value)!.label;

test("the formulas give the numbers of the US macro lab page", () => {
  expect(taylorRateFromUnemployment(3.3, 4)).toBeCloseTo(5.55);
  expect(dollarIndex([1, 1, 1, 1, 1, 1])).toBeCloseTo(50.143_481_12);
  expect(dollarIndex([1.0664, 161.87, 1.27, 1.4, 10.5, 0.89])).toBeCloseTo(106.3, 1);
  expect(dollarIndex([0, 1, 1, 1, 1, 1])).toBeUndefined();
});

test("a band starts at its lower bound", () => {
  expect([0.29, 0.3, 0.5].map((value) => bandOf("SAHM_RULE", value))).toEqual([
    "No signal",
    "Warning zone",
    "Recession signal",
  ]);

  expect([1, 2, 3, 4].map((value) => bandOf("GROWTH_INFLATION_REGIME", value))).toEqual([
    "Overheating",
    "Goldilocks",
    "Stagflation",
    "Slowdown",
  ]);

  expect(bandOf("SPREAD_10Y_2Y", -0.01)).toBe("Inverted");
});

test("a branch is met only when every condition holds and says when it cannot know", () => {
  const conditions = [
    { code: "A", atLeast: 2 },
    { code: "B", below: 1 },
  ];

  expect(evaluateConditions(conditions, latest({ A: 2, B: 0 }))).toBe("met");
  expect(evaluateConditions(conditions, latest({ A: 2, B: 1 }))).toBe("unmet");
  expect(evaluateConditions(conditions, latest({ A: 2 }))).toBe("no-data");
  expect(evaluateConditions(conditions, latest({ A: 1 }))).toBe("unmet");
  expect(evaluateConditions([], latest({}))).toBe("judgement");

  const inflation = OUTLOOKS[0]!;

  expect([3.7, 4.5, 2.9, 4].map((value) => currentBranch(inflation, value)?.kind)).toEqual([
    "base",
    "up",
    "down",
    undefined,
  ]);
});

test("market tilts add up the rules that fire", () => {
  const recession = marketTilt(
    "stocks",
    TILT_RULES,
    latest({ "GDP_REAL:qoq_ann": -1, SAHM_RULE: 0.6 }),
  );

  expect([recession.score, recession.label, recession.effects.length]).toEqual([
    -2,
    "Strong headwind",
    2,
  ]);

  expect(marketTilt("bonds", TILT_RULES, latest({ SAHM_RULE: 0.6 })).label).toBe("Tailwind");

  expect(marketTilt("gold", TILT_RULES, latest({}))).toEqual({
    score: 0,
    label: "Neutral",
    effects: [],
  });
});

test("the terminal stays complete without data", () => {
  const now = new Date("2026-12-19");

  const terminal = toTerminalResponse(
    createCountryIso3("USA"),
    [],
    latest({ SAHM_RULE: 0.6 }),
    true,
    now,
  );

  expect([terminal.signals.length, terminal.outlooks.length, terminal.markets.length]).toEqual([
    12, 8, 6,
  ]);

  expect(terminal.signals.filter((signal) => signal.current).length).toBe(1);

  expect(terminal.refresh).toEqual({
    total: 0,
    waiting: 0,
    isCalculating: true,
    lastPolledAt: null,
  });
});

test("new signals are computed over the history", () => {
  const monthly = (code: string, valueAt: (month: number) => number) => ({
    series: { id: code, frequency: "monthly" as const, unit: "Index" },
    indicator: { code },
    observations: Array.from({ length: 30 }, (_, month) =>
      createPoint(new Date(Date.UTC(2024, month, 1)).toISOString().slice(0, 10), valueAt(month)),
    ),
  });

  const features = computeCountryFeatures(
    crypto.randomUUID(),
    [
      monthly("CPI_HEADLINE", (month) => 100 * 1.04 ** (month / 12)),
      monthly("CPI_CORE", (month) => 100 * 1.03 ** (month / 12)),
      monthly("UNEMPLOYMENT_RATE", () => 4),
    ],
    new Date("2026-12-19"),
  );

  const last = (code: string) =>
    features.findLast((feature) => feature.featureCode === code)?.value;

  expect(last("INFLATION_HEADLINE_GAP")).toBeCloseTo(1);
  expect(last("MISERY_INDEX")).toBeCloseTo(8);
  expect(last("TAYLOR_UNEMPLOYMENT_RATE")).toBeUndefined();
});

test("a refresh waits an hour after the last poll", () => {
  const now = new Date("2026-12-19T12:00:00Z");

  expect(canRefresh(null, now)).toBe(true);
  expect(canRefresh(new Date("2026-12-19T11:00:00Z"), now)).toBe(true);
  expect(canRefresh(new Date("2026-12-19T11:00:01Z"), now)).toBe(false);
});
