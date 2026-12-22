import { describe, expect, test } from "bun:test";
import { changeProfile, createProfile } from "@/modules/workspace/domain/profiles/profile.entity";
import { EMPTY_SETTINGS } from "@/modules/workspace/domain/profiles/constants/empty-settings";

const now = new Date("2026-12-22T00:00:00Z");
const later = new Date("2026-12-23T00:00:00Z");
const empty = createProfile("id", "owner", now);

describe("profile", () => {
  test("starts empty", () => {
    expect(empty).toMatchObject({ ownerId: "owner", watchlist: [], pins: [], alerts: [] });
  });

  test("normalizes tickers and drops repeats", () => {
    const profile = changeProfile(
      empty,
      { ...EMPTY_SETTINGS, watchlist: [" aapl ", "AAPL", "brk.b"] },
      later,
    );

    expect(profile.watchlist).toEqual(["AAPL", "BRK-B"]);
    expect(profile.updatedAt).toBe(later);
    expect(profile.createdAt).toBe(now);
  });

  test("keeps one tile per kind and reference", () => {
    const profile = changeProfile(
      empty,
      {
        ...EMPTY_SETTINGS,
        pins: [
          { kind: "chart", reference: "msft" },
          { kind: "chart", reference: "MSFT" },
          { kind: "indicator", reference: "CPI_HEADLINE:yoy" },
        ],
      },
      later,
    );

    expect(profile.pins).toEqual([
      { kind: "chart", reference: "MSFT" },
      { kind: "indicator", reference: "CPI_HEADLINE:yoy" },
    ]);
  });

  test("keeps keywords once, whatever their case", () => {
    const profile = changeProfile(
      empty,
      { ...EMPTY_SETTINGS, followedKeywords: ["Fed", "fed", " rate  cut "] },
      later,
    );

    expect(profile.followedKeywords).toEqual(["Fed", "rate cut"]);
  });

  test("refuses bad tickers, kinds, directions and levels", () => {
    const change = (settings: Partial<Parameters<typeof changeProfile>[1]>) => () =>
      changeProfile(empty, { ...EMPTY_SETTINGS, ...settings }, later);

    const alert = { target: "CPI_HEADLINE:yoy", direction: "above", threshold: 4 };

    expect(change({ watchlist: ["not a ticker"] })).toThrow("Workspace.TickerSymbol.Invalid");

    expect(change({ pins: [{ kind: "video", reference: "x" }] })).toThrow(
      "Workspace.Profile.InvalidChoice",
    );

    expect(change({ alerts: [{ ...alert, direction: "sideways" }] })).toThrow(
      "Workspace.Profile.InvalidChoice",
    );

    expect(change({ alerts: [{ ...alert, threshold: Number.NaN }] })).toThrow(
      "Workspace.Profile.InvalidThreshold",
    );

    expect(change({ mutedKeywords: [""] })).toThrow("Workspace.Profile.InvalidKeyword");
  });

  test("refuses a watchlist that is too long", () => {
    const watchlist = Array.from({ length: 51 }, (_, index) => `T${index}`);

    expect(() => changeProfile(empty, { ...EMPTY_SETTINGS, watchlist }, later)).toThrow(
      "Workspace.Profile.WatchlistFull",
    );
  });
});
