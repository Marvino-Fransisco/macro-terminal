import { expect, test } from "bun:test";
import { createPoint } from "@/modules/macro/domain/shared/value-objects/point";
import { createTreasuryMacroDataProvider } from "@/modules/macro/infrastructure/treasury/v1/treasury-macro-data-provider";

const clock = { now: () => new Date("2026-12-22T00:00:00Z") };

test("Treasury rows become sorted points, blanks are skipped and a year is fetched once", async () => {
  const urls: string[] = [];

  const provider = createTreasuryMacroDataProvider(
    "https://treasury.test",
    {
      async textAsync(url) {
        urls.push(url.pathname);

        return 'Date,"1 Mo","10 Yr"\n12/21/2026,4.31,5.02\n12/18/2026,,4.98\n';
      },
    },
    clock,
  );

  const read = async (providerSeriesId: string) =>
    provider.fetchObservationsAsync({ providerSeriesId, from: "2026-01-01" });

  expect(await read("10 Yr")).toEqual([
    createPoint("2026-12-18", 4.98),
    createPoint("2026-12-21", 5.02),
  ]);

  expect(await read("1 Mo")).toEqual([createPoint("2026-12-21", 4.31)]);
  expect(urls).toEqual(["/daily-treasury-rates.csv/2026/all"]);
});

test("an answer without the wanted column fails", async () => {
  const provider = createTreasuryMacroDataProvider(
    "https://treasury.test",
    { textAsync: async () => "<html></html>" },
    clock,
  );

  await expect(
    provider.fetchObservationsAsync({ providerSeriesId: "10 Yr", from: "2026-01-01" }),
  ).rejects.toThrow("Macro.Provider.RequestRefused");
});
