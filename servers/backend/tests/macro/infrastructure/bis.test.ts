import { expect, test } from "bun:test";
import { createPoint } from "@/modules/macro/domain/shared/value-objects/point";
import { createBisMacroDataProvider } from "@/modules/macro/infrastructure/bis/v2/bis-macro-data-provider";

const reply = (periods: string[], values: (string | null)[]) => ({
  data: {
    dataSets: [
      {
        series: {
          "0:0": {
            observations: Object.fromEntries(values.map((value, index) => [index, [value, 0]])),
          },
        },
      },
    ],
    structure: {
      dimensions: { observation: [{ id: "TIME_PERIOD", values: periods.map((id) => ({ id })) }] },
    },
  },
});

function fakeHttp(body: unknown) {
  const urls: URL[] = [];

  return {
    urls,
    async jsonAsync(url: URL) {
      urls.push(url);

      return body;
    },
  };
}

test("BIS months start on the first day and missing values are skipped", async () => {
  const http = fakeHttp(reply(["2026-10", "2026-08", "2026-09"], ["2.5", "2.1", "NaN"]));

  const points = await createBisMacroDataProvider(
    "https://bis.test/api/v2",
    http,
  ).fetchObservationsAsync({ providerSeriesId: "WS_LONG_CPI/M.DE.771" });

  expect(points).toEqual([createPoint("2026-08-01", 2.1), createPoint("2026-10-01", 2.5)]);
  expect(http.urls[0]?.pathname).toBe("/api/v2/data/dataflow/BIS/WS_LONG_CPI/1.0/M.DE.771");
});

test("BIS daily updates ask only for the wanted period", async () => {
  const http = fakeHttp(reply(["2026-12-15"], ["4.125"]));

  const points = await createBisMacroDataProvider(
    "https://bis.test/api/v2",
    http,
  ).fetchObservationsAsync({ providerSeriesId: "WS_CBPOL/D.US", from: "2026-12-01" });

  expect(points).toEqual([createPoint("2026-12-15", 4.125)]);
  expect(http.urls[0]?.searchParams.get("startPeriod")).toBe("2026-12-01");
});

test("a malformed BIS series id is refused before any request", async () => {
  const http = fakeHttp({});
  const provider = createBisMacroDataProvider("https://bis.test/api/v2", http);

  await expect(provider.fetchObservationsAsync({ providerSeriesId: "../secret" })).rejects.toThrow(
    "Macro.Provider.InvalidSeriesId",
  );

  expect(http.urls).toEqual([]);
});
