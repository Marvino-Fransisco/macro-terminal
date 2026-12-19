import { ENV } from "@/platform/configuration/configurations/env.options";
import { createSupabaseConnection } from "@/platform/persistence/supabase/supabase.connection";
import { createMacroRepository } from "@/modules/macro/infrastructure/postgresql/repositories/macro-repository";
import { createFredProvider } from "@/modules/macro/infrastructure/fred/fred-macro-data-provider";
import { createWorldBankProvider } from "@/modules/macro/infrastructure/world-bank/world-bank-macro-data-provider";
import { createProviderRegistry } from "@/modules/macro/infrastructure/providers/provider-registry";
import { createIngestSeries } from "@/modules/macro/application/common/commands/ingest-series.handler";
import { createIngestWorker } from "@/modules/macro/api/workers/ingest.worker";
import { createFeatureWorker } from "@/modules/macro/api/workers/feature.worker";
import { createComputeFeatures } from "@/modules/macro/application/common/commands/compute-features.handler";
import { createProviderAlertWorker } from "@/modules/macro/api/workers/provider-alert.worker";

async function main() {
  const db = await createSupabaseConnection();
  const repository = createMacroRepository(db);
  const resolve = createProviderRegistry({
    worldbank: createWorldBankProvider(ENV.WORLD_BANK_API_URL),
    ...(ENV.FRED_API_KEY ? { fred: createFredProvider(ENV.FRED_API_KEY, ENV.FRED_API_URL) } : {}),
  });
  const tick = createIngestWorker(repository, createIngestSeries(repository, resolve));
  const features = createFeatureWorker(repository, createComputeFeatures(repository));
  const alerts = createProviderAlertWorker(repository);
  let lastAlertCheck = 0;
  let stopping = false;
  let wake: (() => void) | undefined;
  const stop = () => { stopping = true; wake?.(); };
  process.once("SIGTERM", stop);
  process.once("SIGINT", stop);
  try {
    while (!stopping) {
      await tick();
      await features();
      if (Date.now() - lastAlertCheck >= 60_000) {
        await alerts();
        lastAlertCheck = Date.now();
      }
      if (stopping) break;
      await new Promise<void>((resolveWait) => {
        const timer = setTimeout(resolveWait, 5000);
        wake = () => { clearTimeout(timer); resolveWait(); };
      });
      wake = undefined;
    }
  } finally {
    process.removeListener("SIGTERM", stop);
    process.removeListener("SIGINT", stop);
    await db.$client.end();
  }
}

main().catch((error: unknown) => {
  console.error("Macro worker stopped", error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
