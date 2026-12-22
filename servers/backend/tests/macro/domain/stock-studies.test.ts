import { expect, test } from "bun:test";
import {
  dailyMoves,
  measureReaction,
} from "@/modules/macro/domain/feature-observations/value-objects/release-reaction";
import { studySectors } from "@/modules/macro/domain/feature-observations/value-objects/sector-study";
import { createPeriodDate } from "@/modules/macro/domain/shared/value-objects/period-date";
import { createPoint } from "@/modules/macro/domain/shared/value-objects/point";
import {
  toDataEvents,
  toMeetingEvents,
} from "@/modules/macro/application/common/mappers/release-reaction.mapper";

const date = createPeriodDate;

test("sectors are ranked by how much they beat the market in each regime", () => {
  const studies = studySectors(
    [
      { month: "2026-01", market: 1, returns: { A: 3, B: 0 } },
      { month: "2026-02", market: 1, returns: { A: 0, B: 0 } },
      { month: "2026-03", market: -2, returns: { A: -3, B: 1 } },
      { month: "2026-04", market: 2, returns: { A: 4 } },
      { month: "2026-05", market: 9, returns: { A: 9, B: 9 } },
    ],
    [createPoint("2026-01-01", 2), createPoint("2026-03-01", 4), createPoint("2026-04-01", 2)],
    ["A", "B"],
  );

  expect(studies.map(({ regime, months, episodes }) => [regime, months, episodes])).toEqual([
    [2, 3, 2],
    [4, 1, 1],
  ]);

  expect(studies[0]?.sectors[0]).toEqual({ sector: "A", excess: 1, beatShare: 67 });
  expect(studies[1]?.sectors.map(({ sector }) => sector)).toEqual(["B", "A"]);
});

test("a release on a closed day is matched to the next trading day", () => {
  const moves = dailyMoves([
    createPoint("2026-04-01", 100),
    createPoint("2026-04-02", 101),
    createPoint("2026-04-06", 99.99),
    createPoint("2026-05-20", 99.99),
  ]);

  const reaction = measureReaction(moves, [
    { date: date("2026-04-02"), outcome: "higher" },
    { date: date("2026-04-03"), outcome: "lower" },
    { date: date("2026-05-01"), outcome: "lower" },
  ]);

  expect(reaction?.count).toBe(2);
  expect(reaction?.best).toMatchObject({ date: "2026-04-02", outcome: "higher" });
  expect(reaction?.worst.date).toBe(date("2026-04-06"));
  expect(reaction?.average).toBeCloseTo(0);
  expect(reaction?.size).toBeCloseTo(1);
  expect(reaction?.upShare).toBe(50);

  expect(reaction?.outcomes.map(({ outcome, count }) => [outcome, count])).toEqual([
    ["higher", 1],
    ["lower", 1],
  ]);

  expect(measureReaction(moves, [])).toBeUndefined();
});

test("a report is compared with the month before after rounding", () => {
  const history = [
    createPoint("2026-08-01", 2.94),
    createPoint("2026-09-01", 2.91),
    createPoint("2026-10-01", 3.2),
    createPoint("2026-11-01", 3),
  ];

  const releases = [
    { periodDate: date("2026-08-01"), releasedOn: date("2026-09-11") },
    { periodDate: date("2026-09-01"), releasedOn: date("2026-10-14") },
    { periodDate: date("2026-10-01"), releasedOn: date("2026-12-10") },
    { periodDate: date("2026-11-01"), releasedOn: date("2026-12-10") },
  ];

  expect(toDataEvents(releases, "CPI_HEADLINE:yoy", history)).toEqual([
    { date: date("2026-10-14"), outcome: "same" },
    { date: date("2026-12-10"), outcome: "lower" },
  ]);
});

test("a report is skipped when the month before was never published", () => {
  const history = [createPoint("2025-09-01", 3), createPoint("2025-11-01", 2.7)];
  const releases = [{ periodDate: date("2025-11-01"), releasedOn: date("2025-12-18") }];

  expect(toDataEvents(releases, "CPI_HEADLINE:yoy", history)).toEqual([]);
});

test("a Fed decision is read from the rate on the next day", () => {
  const rates = [
    createPoint("2026-09-15", 4),
    createPoint("2026-09-16", 4),
    createPoint("2026-09-17", 4.25),
    createPoint("2026-10-28", 4.25),
    createPoint("2026-10-29", 4),
  ];

  expect(
    toMeetingEvents([date("2026-09-16"), date("2026-10-28"), date("2026-12-09")], rates),
  ).toEqual([
    { date: date("2026-09-16"), outcome: "raised" },
    { date: date("2026-10-28"), outcome: "cut" },
  ]);
});
