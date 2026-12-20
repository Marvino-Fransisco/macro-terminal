import { expect, test } from "bun:test";
import { createPoint } from "@/modules/macro/domain/shared/value-objects/point";
import { createBlsMacroDataProvider } from "@/modules/macro/infrastructure/bls/v2/bls-macro-data-provider";

const BLS_URL = "https://api.bls.gov/publicAPI/v2";
const clock = { now: () => new Date("2026-12-19") };

const reply = (data: object[], status = "REQUEST_SUCCEEDED") => ({
  status,
  message: [],
  Results: { series: [{ seriesID: "LNS14000000", data }] },
});

function fakeHttp(respond: (url: URL) => unknown) {
  const urls: URL[] = [];

  return {
    urls,
    async jsonAsync(url: URL) {
      urls.push(url);

      return respond(url);
    },
  };
}

test("BLS skips missing months and annual averages and sorts by date", async () => {
  const http = fakeHttp(() =>
    reply([
      { year: "2025", period: "M13", value: "4.2" },
      { year: "2025", period: "M11", value: "4.5" },
      { year: "2025", period: "M10", value: "-" },
      { year: "2025", period: "M09", value: "159,540" },
    ]),
  );

  const points = await createBlsMacroDataProvider(
    BLS_URL,
    undefined,
    http,
    clock,
  ).fetchObservationsAsync({
    providerSeriesId: "LNS14000000",
  });

  expect(points).toEqual([createPoint("2025-09-01", 159_540), createPoint("2025-11-01", 4.5)]);
  expect(http.urls.map((url) => url.search)).toEqual(["?startyear=2017&endyear=2026"]);
});

test("BLS with a key asks for the whole history in blocks of 20 years", async () => {
  const http = fakeHttp(() => reply([]));

  await createBlsMacroDataProvider(BLS_URL, "key", http, clock).fetchObservationsAsync({
    providerSeriesId: "LNS14000000",
  });

  expect(http.urls.map((url) => url.searchParams.get("startyear"))).toEqual([
    "1948",
    "1968",
    "1988",
    "2008",
  ]);

  expect(http.urls.at(-1)!.searchParams.get("endyear")).toBe("2026");
});

test("a refused BLS request fails", async () => {
  const http = fakeHttp(() => ({
    status: "REQUEST_NOT_PROCESSED",
    message: ["daily threshold"],
    Results: {},
  }));

  const refused = createBlsMacroDataProvider(
    BLS_URL,
    undefined,
    http,
    clock,
  ).fetchObservationsAsync({
    providerSeriesId: "LNS14000000",
  });

  await expect(refused).rejects.toThrow("Macro.Provider.RequestRefused");
});
