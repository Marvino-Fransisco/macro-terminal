import { expect, test } from "bun:test";
import { createListAuctionsHandler } from "@/modules/macro/application/common/queries/list-auctions.handler";
import { rateAuctions } from "@/modules/macro/domain/shared/value-objects/treasury-auction";
import { createTreasuryDirectAuctionSource } from "@/modules/macro/infrastructure/treasury-direct/v1/treasury-direct-auction-source";

const clock = { now: () => new Date("2026-12-22T00:00:00Z") };

const row = (type: string, day: string, cover: string, term = "10-Year") => ({
  competitiveAuctionCloseDate: `${day}T00:00:00`,
  issueDate: `${day}T00:00:00`,
  type,
  originalSecurityTerm: cover === "" ? "" : term,
  securityTerm: term,
  reopening: "Yes",
  offeringAmount: "39000000000",
  highYield: cover === "" ? "" : "4.977",
  bidToCoverRatio: cover,
});

test("results are read for notes and bonds, and bills are left out", async () => {
  const urls: string[] = [];

  const source = createTreasuryDirectAuctionSource("https://www.treasurydirect.test", clock, {
    jsonAsync: async (url) => {
      urls.push(url.toString());

      return url.searchParams.get("type") === "Note"
        ? [
            row("Note", "2026-12-08", "2.64"),
            row("Bill", "2026-12-08", "2.9"),
            row("TIPS", "2026-11-20", "2.4"),
          ]
        : [row("Bond", "2026-12-10", "2.57", "30-Year")];
    },
  });

  expect(await source.listResultsAsync()).toEqual([
    {
      auctionDate: "2026-12-08",
      issueDate: "2026-12-08",
      kind: "Note",
      term: "10-Year",
      isReopening: true,
      amount: 39_000_000_000,
      yield: 4.977,
      bidToCover: 2.64,
    },
    {
      auctionDate: "2026-12-10",
      issueDate: "2026-12-10",
      kind: "Bond",
      term: "30-Year",
      isReopening: true,
      amount: 39_000_000_000,
      yield: 4.977,
      bidToCover: 2.57,
    },
  ]);

  expect(urls).toEqual([
    "https://www.treasurydirect.test/TA_WS/securities/auctioned?format=json&days=400&type=Note",
    "https://www.treasurydirect.test/TA_WS/securities/auctioned?format=json&days=400&type=Bond",
  ]);
});

test("demand compares the bid-to-cover with earlier auctions of the same term", () => {
  const auction = (auctionDate: string, bidToCover: number | null, term = "10-Year") => ({
    auctionDate,
    issueDate: auctionDate,
    kind: "Note",
    term,
    isReopening: false,
    amount: null,
    yield: null,
    bidToCover,
  });

  const rated = rateAuctions([
    auction("2026-09-08", 2.5),
    auction("2026-10-08", 2.5),
    auction("2026-11-08", 2.5),
    auction("2026-12-08", 2.2),
    auction("2026-12-09", 2.9, "3-Year"),
  ]);

  expect(rated.map(({ auctionDate, demand }) => [auctionDate, demand])).toEqual([
    ["2026-12-09", null],
    ["2026-12-08", "weak"],
    ["2026-11-08", null],
    ["2026-10-08", null],
    ["2026-09-08", null],
  ]);

  expect(rated[1]?.usualBidToCover).toBeCloseTo(2.5);
});

test("without a source the list says it is not available, and upcoming auctions come soonest first", async () => {
  expect(await createListAuctionsHandler(undefined).handleAsync()).toEqual({
    isAvailable: false,
    upcoming: [],
    results: [],
  });

  const source = createTreasuryDirectAuctionSource("https://www.treasurydirect.test", clock, {
    jsonAsync: async (url) =>
      url.pathname.endsWith("/upcoming")
        ? [row("Note", "2026-12-29", ""), row("Note", "2026-12-23", "", "2-Year")]
        : [],
  });

  const list = await createListAuctionsHandler(source).handleAsync();

  expect(
    list.upcoming.map(({ auctionDate, term, yield: rate }) => [auctionDate, term, rate]),
  ).toEqual([
    ["2026-12-23", "2-Year", null],
    ["2026-12-29", "10-Year", null],
  ]);
});
