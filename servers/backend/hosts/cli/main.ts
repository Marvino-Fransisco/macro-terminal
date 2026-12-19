import { composeMacroModule } from "@/modules/macro/infrastructure/macro.registration";
import { ENV } from "@/platform/configuration/configurations/env.options";
import { createSupabaseConnectionAsync } from "@/platform/persistence/supabase/supabase.connection";
import { createSystemClock } from "@/platform/time/system-clock";
import { createProviders } from "../providers";
import { backfillAsync, calendarAsync, coverageAsync } from "./commands/operate";
import { seedAsync, seedFredAsync, seedWorldBankAsync } from "./commands/seed";
import { validateFredAsync, validateWorldBankAsync } from "./commands/validate";
import type { CliContext, CliProviders } from "./context";

const OFFLINE: Readonly<Record<string, (providers: CliProviders, args: readonly string[]) => Promise<void>>> = {
  "validate-fred": validateFredAsync,
  "validate-worldbank": validateWorldBankAsync,
};

const DATABASE: Readonly<Record<string, (context: CliContext, args: readonly string[]) => Promise<void>>> = {
  seed: seedAsync,
  "seed-fred": seedFredAsync,
  "seed-worldbank": seedWorldBankAsync,
  backfill: backfillAsync,
  calendar: calendarAsync,
  coverage: coverageAsync,
};

async function mainAsync([command = "", ...args]: readonly string[]) {
  const providers = createProviders(ENV);
  const offline = OFFLINE[command];
  if (offline) {
    return offline(providers, args);
  }
  const run = DATABASE[command];
  if (!run) {
    throw new Error(`Commands: ${[...Object.keys(OFFLINE), ...Object.keys(DATABASE)].join(", ")}`);
  }
  const db = await createSupabaseConnectionAsync();
  try {
    await run({ ...providers, db, macro: composeMacroModule(db, providers.resolve, createSystemClock()) }, args);
  } finally {
    await db.$client.end();
  }
}

mainAsync(process.argv.slice(2)).catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
