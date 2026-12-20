import { describe, expect, test } from "bun:test";
import { createReleaseEvent } from "@/modules/macro/domain/release-events/release-event.entity";
import { createSeries } from "@/modules/macro/domain/series/series.entity";
import { createPriority } from "@/modules/macro/domain/series/value-objects/priority";
import { acceleratePolling } from "@/modules/macro/domain/services/accelerate-polling";
import { createPeriodDate } from "@/modules/macro/domain/shared/value-objects/period-date";

const now = new Date("2026-01-10T12:00:00Z");

const series = {
  ...createSeries(
    "s",
    {
      indicatorId: "i",
      countryId: "c",
      provider: "fred",
      providerSeriesId: "GDP",
      priority: createPriority(1),
      frequency: "monthly",
      unit: "Index",
      seasonalAdjustment: "sa",
      methodology: "",
      providerReleaseId: "r",
    },
    now,
  ),
  nextPollAt: new Date("2026-02-01T00:00:00Z"),
};

const release = (date: string, releaseId = "r") =>
  createReleaseEvent(
    date,
    {
      provider: "fred",
      releaseId,
      releaseName: "Release",
      scheduledDate: createPeriodDate(date),
      publishedAt: null,
    },
    now,
  );

const nextPolls = (...releases: ReturnType<typeof release>[]) =>
  acceleratePolling(releases, [series], now).map((item) => item.nextPollAt.toISOString());

describe("accelerate polling", () => {
  test("polls at the earliest upcoming release", () => {
    expect(nextPolls(release("2026-01-20"), release("2026-01-15"))).toEqual([
      "2026-01-15T00:00:00.000Z",
    ]);
  });

  test("polls now for a release of today", () => {
    expect(nextPolls(release("2026-01-10"))).toEqual([now.toISOString()]);
  });

  test("ignores past, later and unrelated releases", () => {
    expect(
      nextPolls(release("2026-01-09"), release("2026-02-02"), release("2026-01-15", "other")),
    ).toEqual([]);
  });
});
