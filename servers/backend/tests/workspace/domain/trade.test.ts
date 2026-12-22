import { describe, expect, test } from "bun:test";
import {
  closeTrade,
  createTrade,
  tradeReturn,
} from "@/modules/workspace/domain/trades/trade.entity";

const now = new Date("2026-12-22T00:00:00Z");

const draft = {
  symbol: "aapl",
  side: "long",
  quantity: 10,
  entryLevel: 200,
  enteredOn: "2026-12-01",
};

describe("trade", () => {
  test("opens with a normalized ticker and no exit", () => {
    const trade = createTrade("id", "owner", draft, now);

    expect(trade).toMatchObject({ symbol: "AAPL", side: "long", exitPrice: null, note: null });
  });

  test("closes once, on or after the day it opened", () => {
    const trade = createTrade("id", "owner", draft, now);
    const closed = closeTrade(trade, 220, "2026-12-10", now);

    expect(closed).toMatchObject({ exitPrice: 220, exitedOn: "2026-12-10" });

    expect(() => closeTrade(closed, 230, "2026-12-11", now)).toThrow(
      "Workspace.Trade.AlreadyClosed",
    );

    expect(() => closeTrade(trade, 220, "2026-11-30", now)).toThrow(
      "Workspace.Trade.ExitBeforeEntry",
    );
  });

  test("returns the gain of a long and of a short", () => {
    expect(tradeReturn("long", 200, 220)).toBeCloseTo(10);
    expect(tradeReturn("short", 200, 220)).toBeCloseTo(-10);
    expect(tradeReturn("long", 200, null)).toBeNull();
  });

  test("refuses bad sides, amounts and days", () => {
    const open = (change: Partial<typeof draft>) => () =>
      createTrade("id", "owner", { ...draft, ...change }, now);

    expect(open({ side: "flat" })).toThrow("Workspace.Trade.InvalidSide");
    expect(open({ quantity: 0 })).toThrow("Workspace.Trade.InvalidAmount");
    expect(open({ entryLevel: -1 })).toThrow("Workspace.Trade.InvalidAmount");
    expect(open({ enteredOn: "yesterday" })).toThrow("Workspace.Trade.InvalidDay");
  });
});
