import { expect, test } from "bun:test";
import { summarizeInsiders } from "@/modules/equity/domain/shared/value-objects/insider-trade";
import { comparePortfolios } from "@/modules/equity/domain/shared/value-objects/portfolio";
import {
  estimateNextReport,
  resultDays,
} from "@/modules/equity/domain/shared/value-objects/report-dates";
import { createTicker, createTickers } from "@/modules/equity/domain/shared/value-objects/ticker";

const trade = (code: string, shares: number, price: number | null) => ({
  filedOn: "2026-12-02",
  tradedOn: "2026-12-01",
  insider: "A",
  role: "Director",
  code,
  shares,
  price,
  sharesAfter: null,
});

test("the next one is expected a year after the same quarter", () => {
  expect(
    estimateNextReport(["2026-10-29", "2026-07-30", "2026-04-30", "2026-01-29", "2025-10-30"]),
  ).toBe("2027-01-28");
});

test("with a short history the next one is a quarter later", () => {
  expect(estimateNextReport(["2026-10-29"])).toBe("2027-01-28");
  expect(estimateNextReport([])).toBeNull();
});

test("an early update in the same quarter is not counted as results", () => {
  expect(resultDays(["2026-10-02", "2026-10-21", "2026-07-02", "2026-07-22"])).toEqual([
    "2026-10-21",
    "2026-07-22",
  ]);
});

test("are upper case with a dash for share classes", () => {
  expect(String(createTicker(" brk.b "))).toBe("BRK-B");
  expect(createTickers("aapl, msft,,AAPL").map(String)).toEqual(["AAPL", "MSFT"]);
  expect(() => createTicker("not a ticker")).toThrow("Equity.Ticker.Invalid");
});

test("only market buys and sales are summed", () => {
  expect(
    summarizeInsiders([
      trade("P", 10, 5),
      trade("S", 100, 2),
      trade("S", 1, 3),
      trade("A", 9, null),
    ]),
  ).toEqual({ buys: { count: 1, value: 50 }, sells: { count: 2, value: 203 } });
});

const holding = (cusip: string, value: number, shares: number) => ({
  issuer: cusip,
  cusip,
  value,
  shares,
});

test("positions are merged, weighted and compared with the quarter before", () => {
  const portfolio = comparePortfolios(
    [holding("A", 600, 60), holding("A", 200, 20), holding("B", 100, 5), holding("C", 100, 10)],
    [holding("A", 500, 40), holding("B", 300, 15), holding("D", 50, 1)],
  );

  expect(portfolio.total).toBe(1000);

  expect(portfolio.positions.map(({ cusip, weight, change }) => [cusip, weight, change])).toEqual([
    ["A", 80, "added"],
    ["B", 10, "trimmed"],
    ["C", 10, "new"],
  ]);

  expect(portfolio.positions[0]?.sharesChange).toBeCloseTo(100);
  expect(portfolio.exits.map(({ cusip }) => cusip)).toEqual(["D"]);
});

test("without an earlier report nothing is called new", () => {
  const { positions, exits } = comparePortfolios([holding("A", 1, 1)], undefined);

  expect(positions.map(({ change }) => change)).toEqual(["unchanged"]);
  expect(exits).toEqual([]);
});
