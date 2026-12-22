import { expect, test } from "bun:test";
import {
  readGauge,
  type Gauge,
  type GaugePart,
} from "@/modules/macro/domain/feature-observations/value-objects/gauge";
import { createPeriodDate } from "@/modules/macro/domain/shared/value-objects/period-date";
import { createPoint } from "@/modules/macro/domain/shared/value-objects/point";
import { POLICY_STANCE } from "@/modules/macro/application/common/constants/policy-stance";
import { STOCK_WEATHER } from "@/modules/macro/application/common/constants/stock-weather";

const today = createPeriodDate("2026-12-22");
const reasons = { high: "high", middle: "middle", low: "low" };

const part = (overrides: Partial<GaugePart>): GaugePart => ({
  key: "part",
  name: "Part",
  code: "A",
  measure: { kind: "level" },
  unit: "%",
  decimals: 1,
  weight: 1,
  high: 2,
  low: 1,
  highVote: 1,
  reasons,
  ...overrides,
});

const gauge = (...parts: GaugePart[]): Gauge => ({
  parts,
  bands: [
    { from: null, label: "Low", tone: "bad", meaning: "" },
    { from: 0, label: "High", tone: "good", meaning: "" },
  ],
});

test("votes are weighted and the high side can count against the score", () => {
  const histories = new Map([
    ["A", [createPoint("2026-12-01", 3)]],
    ["B", [createPoint("2026-12-01", 3)]],
  ]);

  const result = readGauge(
    gauge(part({ weight: 3 }), part({ code: "B", highVote: -1 })),
    histories,
    today,
  );

  expect(result.readings.map(({ vote }) => vote)).toEqual([1, -1]);
  expect(result.score).toBe(50);
  expect(result.band?.label).toBe("High");
});

test("a change, a gap and a trend are measured against the right reference", () => {
  const histories = new Map([
    [
      "A",
      [createPoint("2026-06-01", 4), createPoint("2026-09-01", 5), createPoint("2026-12-01", 6)],
    ],
    ["B", [createPoint("2026-11-30", 2), createPoint("2026-12-02", 100)]],
  ]);

  const { readings } = readGauge(
    gauge(
      part({ measure: { kind: "change", days: 91 } }),
      part({ measure: { kind: "gap", from: "B" } }),
      part({ measure: { kind: "trend", observations: 3 } }),
      part({ measure: { kind: "trend", observations: 4 } }),
    ),
    histories,
    today,
  );

  expect(readings.map(({ point }) => point?.value)).toEqual([1, 4, expect.closeTo(20), undefined]);
});

test("a gauge has no score when too much data is missing or old", () => {
  const histories = new Map([
    ["A", [createPoint("2026-12-01", 3)]],
    ["B", [createPoint("2020-01-01", 3)]],
  ]);

  const result = readGauge(gauge(part({}), part({ code: "B" })), histories, today);

  expect(result.score).toBeNull();
  expect(result.band).toBeNull();
  expect(result.readings[1]?.point).toBeNull();
});

test("the Fed reading works without FRED data", () => {
  const histories = new Map([
    ["CENTRAL_BANK_RATE", [createPoint("2026-06-01", 3.625), createPoint("2026-12-15", 4.125)]],
    ["YIELD_2Y", [createPoint("2026-12-21", 4.86)]],
    ["CPI_CORE:ann_3m", [createPoint("2026-11-01", 3.6)]],
    ["CPI_CORE:yoy", [createPoint("2026-11-01", 2.9)]],
    ["UNEMPLOYMENT_RATE", [createPoint("2026-11-01", 4)]],
  ]);

  const result = readGauge(POLICY_STANCE, histories, today);

  expect(result.score).toBe(86);
  expect(result.band?.label).toBe("Hawkish");
});

test("the published gauges have ordered thresholds and bands", () => {
  for (const { parts, bands } of [POLICY_STANCE, STOCK_WEATHER]) {
    expect(new Set(parts.map(({ key }) => key)).size).toBe(parts.length);
    expect(parts.every(({ high, low }) => high > low)).toBe(true);

    const starts = bands.map(({ from }) => from ?? -Infinity);

    expect(starts).toEqual(starts.toSorted((a, b) => a - b));
  }
});
