import { expect, test } from "bun:test";
import { INDICATOR_CODES } from "@/modules/macro/application/common/constants/indicator-groups";
import { METRICS } from "@/modules/macro/application/common/constants/metrics";
import { toIndicatorGroupResponse } from "@/modules/macro/application/common/mappers/indicator-group.mapper";
import { createPoint } from "@/modules/macro/domain/shared/value-objects/point";

const board = (points: ReturnType<typeof createPoint>[]) =>
  toIndicatorGroupResponse(
    {
      name: "Growth",
      indicators: [{ code: "GDP_REAL:qoq_ann", upIs: "good", meaning: "The economy" }],
    },
    new Map([["GDP_REAL:qoq_ann", points]]),
  ).indicators[0];

test("every indicator on the board has a name and appears once", () => {
  const names = METRICS.map(({ code }) => code);

  expect(new Set(names).size).toBe(names.length);
  expect(new Set(INDICATOR_CODES).size).toBe(INDICATOR_CODES.length);
  expect(INDICATOR_CODES.filter((code) => !names.includes(code))).toEqual([]);
});

test("an indicator shows its latest, previous and year-ago values", () => {
  const indicator = board([
    createPoint("2025-07-01", 1),
    createPoint("2026-04-01", 2),
    createPoint("2026-07-01", 3),
  ]);

  expect(indicator).toMatchObject({
    latest: { value: 3 },
    previous: { value: 2 },
    yearAgo: { value: 1 },
  });
});

test("a gap is not filled with an older value", () => {
  expect(board([createPoint("2025-01-01", 1), createPoint("2026-07-01", 3)])?.yearAgo).toBeNull();
  expect(board([])).toMatchObject({ latest: null, previous: null, yearAgo: null, trend: [] });
});
