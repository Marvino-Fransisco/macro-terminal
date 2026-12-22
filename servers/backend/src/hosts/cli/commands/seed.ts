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

export async function seedGlobalAsync({ macro }: CliContext) {
  console.info(`Seeded ${await macro.seedGlobalSeriesAsync()} BIS series; redistribution denied`);
}

export async function seedOecdAsync({ macro }: CliContext) {
  console.info(`Seeded ${await macro.seedOecdSeriesAsync()} OECD series; redistribution denied`);
}

export async function seedTreasuryAsync({ macro }: CliContext) {
  console.info(`Seeded ${await macro.seedTreasurySeriesAsync()} Treasury series`);
}

export async function seedAllAsync(context: CliContext) {
  await seedAsync(context);
  await seedGlobalAsync(context);
  await seedBlsAsync(context);
  await seedTreasuryAsync(context);
  await seedWorldBankAsync(context);

  if (!context.fred) {
    console.info("Skipped the FRED and OECD series: set FRED_API_KEY and run seed-all again");

    return;
  }

  await seedFredAsync(context);
  await seedOecdAsync(context);
}

export async function seedWorldBankAsync({ macro }: CliContext) {
  console.info(
    `Seeded ${await macro.seedWorldBankSeriesAsync()} World Bank series; redistribution denied`,
  );
}
