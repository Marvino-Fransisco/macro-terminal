import type { CliContext } from "../context";

export async function seedAsync({ macro }: CliContext) {
  const { countries, indicators } = await macro.seedReferencesAsync();

  console.info(`Seeded ${countries} countries/aggregates and ${indicators} indicators`);
}

export async function seedFredAsync({ macro }: CliContext) {
  console.info(
    `Seeded ${await macro.seedUsSeriesAsync()} metadata-validated FRED series; redistribution denied`,
  );
}

export async function seedBlsAsync({ macro }: CliContext) {
  console.info(`Seeded ${await macro.seedBlsSeriesAsync()} BLS series; redistribution denied`);
}

export async function seedWorldBankAsync({ macro }: CliContext) {
  console.info(
    `Seeded ${await macro.seedWorldBankSeriesAsync()} World Bank series; redistribution denied`,
  );
}
