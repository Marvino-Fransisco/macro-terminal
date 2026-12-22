import { describe, expect, test } from "bun:test";
import { STATEMENT_LINES } from "@/modules/equity/application/common/constants/statement-lines";
import { buildPeriods } from "@/modules/equity/domain/shared/value-objects/company-period";
import { readRatios } from "@/modules/equity/domain/shared/value-objects/company-ratios";
import type { Fact } from "@/modules/equity/domain/shared/value-objects/fact";

const fact = (
  tag: string,
  start: string | null,
  end: string,
  value: number,
  filed = end,
): Fact => ({
  tag,
  start,
  end,
  value,
  filed,
});

const REVENUE = "Revenues";
const INCOME = "NetIncomeLoss";

const facts: Fact[] = [
  fact(REVENUE, "2024-01-01", "2024-12-31", 1000),
  fact(REVENUE, "2025-01-01", "2025-12-31", 1200, "2026-02-01"),
  fact(REVENUE, "2025-01-01", "2025-12-31", 1250, "2026-03-01"),
  fact(REVENUE, "2025-01-01", "2025-03-31", 250),
  fact(REVENUE, "2025-04-01", "2025-06-30", 300),
  fact(REVENUE, "2025-07-01", "2025-09-30", 320),
  fact(REVENUE, "2025-01-01", "2025-06-30", 550),
  fact(INCOME, "2025-01-01", "2025-12-31", 250),
  fact("GrossProfit", "2025-01-01", "2025-12-31", 500),
  fact("NetCashProvidedByUsedInOperatingActivities", "2025-01-01", "2025-12-31", 300),
  fact("PaymentsToAcquirePropertyPlantAndEquipment", "2025-01-01", "2025-12-31", 100),
  fact("StockholdersEquity", null, "2025-12-31", 1000),
  fact("LongTermDebt", null, "2025-12-31", 500),
];

describe("company periods", () => {
  test("a year takes the newest filing and skips half-year figures", () => {
    const years = buildPeriods(facts, STATEMENT_LINES, true);

    expect(years.map(({ end, values }) => [end, values.revenue])).toEqual([
      ["2024-12-31", 1000],
      ["2025-12-31", 1250],
    ]);
  });

  test("the fourth quarter is the year minus the three reported quarters", () => {
    const quarters = buildPeriods(facts, STATEMENT_LINES, false);

    expect(quarters.map(({ end, values }) => [end, values.revenue])).toEqual([
      ["2025-03-31", 250],
      ["2025-06-30", 300],
      ["2025-09-30", 320],
      ["2025-12-31", 380],
    ]);

    expect(quarters.at(-1)?.start).toBe("2025-10-01");
  });

  test("the line with the newest period sets the dates", () => {
    const stale = [
      fact(REVENUE, "2014-01-01", "2014-12-31", 5),
      ...facts.filter((item) => item.tag === INCOME),
    ];

    expect(buildPeriods(stale, STATEMENT_LINES, true).map(({ end }) => end)).toEqual([
      "2025-12-31",
    ]);
  });

  test("ratios come from the lines of the period", () => {
    const [before, latest] = buildPeriods(facts, STATEMENT_LINES, true);

    expect(readRatios(latest!, before)).toEqual({
      grossMargin: 40,
      operatingMargin: null,
      netMargin: 20,
      revenueGrowth: 25,
      freeCashFlow: 200,
      debtToEquity: 50,
      returnOnEquity: 25,
    });
  });
});
