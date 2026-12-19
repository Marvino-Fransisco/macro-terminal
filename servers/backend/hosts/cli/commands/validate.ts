import { writeFile } from "node:fs/promises";
import { US_CATALOG } from "@/modules/macro/domain/indicators/constants/us-catalog";
import { WORLD_BANK_CATALOG } from "@/modules/macro/domain/indicators/constants/world-bank-catalog";
import { requireFred, type CliProviders } from "../context";

const INDENT = 2;
const saveAsync = (path: string, content: object) => writeFile(path, JSON.stringify({ validatedAt: new Date(), ...content }, null, INDENT));

export async function validateFredAsync({ fred }: CliProviders, [path = "fred-validation.json"]: readonly string[]) {
  const provider = requireFred(fred);
  const series = [];
  for (const entry of US_CATALOG) {
    const metadata = await provider.fetchSeriesMetadataAsync(entry.fredId);
    const points = await provider.fetchObservationsAsync({ providerSeriesId: entry.fredId });
    series.push({ ...entry, metadata, copyrightFlag: /copyright/i.test(metadata.notes), redistributable: false, rows: points.length, firstPeriod: points[0]?.periodDate, latestPeriod: points.at(-1)?.periodDate });
  }
  await saveAsync(path, { series });
  console.info(`Validated ${series.length} FRED IDs; wrote ${path}. Redistribution remains denied pending review.`);
}

export async function validateWorldBankAsync({ worldbank }: CliProviders, [path = "worldbank-validation.json"]: readonly string[]) {
  const indicators = [];
  for (const [code, id] of WORLD_BANK_CATALOG) {
    indicators.push({ code, metadata: await worldbank.fetchSeriesMetadataAsync(id) });
  }
  await saveAsync(path, { indicators });
  console.info(`Validated ${indicators.length} World Bank IDs`);
}
