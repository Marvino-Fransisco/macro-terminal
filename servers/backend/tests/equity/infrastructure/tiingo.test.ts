import { expect, test } from "bun:test";
import { createGetScreenerHandler } from "@/modules/equity/application/common/queries/get-screener.handler";
import { createListPricesHandler } from "@/modules/equity/application/common/queries/list-prices.handler";
import { createTiingoPriceSource } from "@/modules/equity/infrastructure/tiingo/v1/tiingo-price-source";

const clock = { now: () => new Date("2026-12-22T00:00:00Z") };

const rows = [
  { date: "2026-12-18T00:00:00.000Z", close: 210, adjClose: 210, splitFactor: 1 },
  { date: "2026-12-17T00:00:00.000Z", close: 200, adjClose: 200, splitFactor: 1 },
];

test("prices are read once per ticker, oldest first", async () => {
  const urls: string[] = [];

  const source = createTiingoPriceSource("https://api.tiingo.test", clock, {
    jsonAsync: async (url) => {
      urls.push(url.toString());

      return rows;
    },
  });

  const bars = await source.listBarsAsync("BRK-B");

  await source.listBarsAsync("BRK-B");

  expect(bars).toEqual([
    { day: "2026-12-17", close: 200, adjustedClose: 200, splitFactor: 1 },
    { day: "2026-12-18", close: 210, adjustedClose: 210, splitFactor: 1 },
  ]);

  expect(urls).toEqual(["https://api.tiingo.test/tiingo/daily/brk-b/prices?startDate=2025-11-17"]);
});

test("without a price source every ticker is unavailable", async () => {
  const result = await createListPricesHandler(undefined).handleAsync("aapl, msft");

  expect(result.isConnected).toBe(false);

  expect(result.prices.map(({ ticker, isAvailable }) => [ticker, isAvailable])).toEqual([
    ["AAPL", false],
    ["MSFT", false],
  ]);
});

test("a ticker whose prices fail does not break the others", async () => {
  const source = createTiingoPriceSource("https://api.tiingo.test", clock, {
    jsonAsync: async (url) => {
      if (url.pathname.includes("/zzzz/")) {
        throw new Error("404");
      }

      return rows;
    },
  });

  const result = await createListPricesHandler(source).handleAsync("AAPL,ZZZZ");

  expect(result.isConnected).toBe(true);
  expect(result.prices[0]).toMatchObject({ ticker: "AAPL", price: 210, changePercent: 5 });
  expect(result.prices[1]).toMatchObject({ ticker: "ZZZZ", isAvailable: false, price: null });

  await expect(createListPricesHandler(source).handleAsync("??")).rejects.toThrow(
    "Equity.Ticker.Invalid",
  );
});

test("the screener joins the last fiscal year with the last price", async () => {
  const fact = (tag: string, value: number, start: string | null, end: string) => ({
    tag,
    value,
    start,
    end,
    filed: "2026-02-01",
  });

  const facts = [
    fact("Revenues", 300, "2024-01-01", "2024-12-31"),
    fact("Revenues", 400, "2025-01-01", "2025-12-31"),
    fact("NetIncomeLoss", 100, "2025-01-01", "2025-12-31"),
    fact("EarningsPerShareDiluted", 10, "2025-01-01", "2025-12-31"),
    fact("WeightedAverageNumberOfDilutedSharesOutstanding", 10, "2025-01-01", "2025-12-31"),
  ];

  const screener = await createGetScreenerHandler(
    { listFactsAsync: async (cik) => (cik === 320193 ? facts : []) },
    {
      listBarsAsync: async () => [
        { day: "2026-12-18", close: 210, adjustedClose: 210, splitFactor: 1 },
      ],
    },
  ).handleAsync();

  const apple = screener.rows.find(({ ticker }) => ticker === "AAPL");

  expect(screener.rows.length).toBeGreaterThan(30);
  expect(apple?.revenueGrowth).toBeCloseTo(33.333, 2);
  expect(apple?.netMargin).toBe(25);

  expect(apple?.valuation).toEqual({
    isPriced: true,
    yearEnd: "2025-12-31",
    marketValue: 2100,
    priceToEarnings: 21,
    priceToSales: 5.25,
    cashFlowYield: null,
  });

  expect(screener.rows.find(({ ticker }) => ticker === "MSFT")?.valuation.isPriced).toBe(false);
});
