import { composeMacroModule } from "@/modules/macro/infrastructure/macro.registration";
import { ENV } from "@/platform/configuration/configurations/env.options";
import { createPostgresConnectionAsync } from "@/platform/persistence/postgres/postgres.connection";
import { createSystemClock } from "@/platform/time/system-clock";
import { createProviders } from "../providers";
import { backfillAsync, calendarAsync, coverageAsync } from "./commands/operate";
import {
  seedAllAsync,
  seedAsync,
  seedBlsAsync,
  seedFredAsync,
  seedGlobalAsync,
  seedOecdAsync,
  seedTreasuryAsync,
  seedWorldBankAsync,
} from "./commands/seed";
import { validateFredAsync, validateWorldBankAsync } from "./commands/validate";
import type { CliContext, CliProviders } from "./context";

const OFFLINE: Readonly<
  Record<string, (providers: CliProviders, args: readonly string[]) => Promise<void>>
> = {
  "validate-fred": validateFredAsync,
  "validate-worldbank": validateWorldBankAsync,
};

const DATABASE: Readonly<
  Record<string, (context: CliContext, args: readonly string[]) => Promise<void>>
> = {
  seed: seedAsync,
  "seed-fred": seedFredAsync,
  "seed-bls": seedBlsAsync,
  "seed-all": seedAllAsync,
  "seed-global": seedGlobalAsync,
  "seed-oecd": seedOecdAsync,
  "seed-treasury": seedTreasuryAsync,
  "seed-worldbank": seedWorldBankAsync,
  backfill: backfillAsync,
  calendar: calendarAsync,
  coverage: coverageAsync,
};

async function mainAsync([command = "", ...args]: readonly string[]) {
  const clock = createSystemClock();
  const providers = { ...createProviders(ENV, clock), clock };
  const offline = OFFLINE[command];

  if (offline) {
    return offline(providers, args);
  }

  const run = DATABASE[command];

  if (!run) {
    throw new Error(`Commands: ${[...Object.keys(OFFLINE), ...Object.keys(DATABASE)].join(", ")}`);
  }

  const db = await createPostgresConnectionAsync();

  try {
    await run({ ...providers, macro: composeMacroModule(db, providers, providers.clock) }, args);
  } finally {
    await db.$client.end();
  }
}

const [, , ...commandLine] = process.argv;

mainAsync(commandLine).catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
