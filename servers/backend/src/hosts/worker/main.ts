import { ENV } from "@/platform/configuration/configurations/env.options";
import { createSupabaseConnectionAsync } from "@/platform/persistence/supabase/supabase.connection";
import { createSystemClock } from "@/platform/time/system-clock";
import { composeMacroModule } from "@/modules/macro/infrastructure/macro.registration";
import { createFeatureWorker } from "@/modules/macro/api/workers/feature.worker";
import { createIngestWorker } from "@/modules/macro/api/workers/ingest.worker";
import { createProviderAlertWorker } from "@/modules/macro/api/workers/provider-alert.worker";
import { createProviders } from "../providers";
import { ALERT_INTERVAL_MS, TICK_INTERVAL_MS } from "./constants/intervals";

const STOP_SIGNALS = ["SIGTERM", "SIGINT"] as const;

async function mainAsync() {
  const db = await createSupabaseConnectionAsync();
  const clock = createSystemClock();
  const jobs = composeMacroModule(db, createProviders(ENV, clock), clock);
  const tick = createIngestWorker(jobs);
  const features = createFeatureWorker(jobs);
  const alerts = createProviderAlertWorker(jobs);
  let lastAlertCheck = 0;
  let stopping = false;
  let wake: (() => void) | undefined;

  const stop = () => {
    stopping = true;
    wake?.();
  };

  STOP_SIGNALS.forEach((signal) => process.once(signal, stop));

  try {
    while (!stopping) {
      let ingested = await tick();

      while (ingested > 0 && !stopping) {
        ingested = await tick();
      }

      if (stopping) {
        break;
      }

      await features();

      const now = clock.now().getTime();

      if (now - lastAlertCheck >= ALERT_INTERVAL_MS) {
        await alerts();
        lastAlertCheck = now;
      }

      if (stopping) {
        break;
      }

      await new Promise<void>((resolveWait) => {
        const timer = setTimeout(resolveWait, TICK_INTERVAL_MS);

        wake = () => {
          clearTimeout(timer);
          resolveWait();
        };
      });

      wake = undefined;
    }
  } finally {
    STOP_SIGNALS.forEach((signal) => process.removeListener(signal, stop));
    await db.$client.end();
  }
}

mainAsync().catch((error: unknown) => {
  console.error("Macro worker stopped", error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
