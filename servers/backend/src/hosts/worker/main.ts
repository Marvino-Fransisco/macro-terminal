import { setTimeout } from "node:timers/promises";
import { ENV } from "@/platform/configuration/configurations/env.options";
import { createPostgresConnectionAsync } from "@/platform/persistence/postgres/postgres.connection";
import { createSystemClock } from "@/platform/time/system-clock";
import { composeMacroModule } from "@/modules/macro/infrastructure/macro.registration";
import { createFeatureWorker } from "@/modules/macro/api/workers/feature.worker";
import { createIngestWorker } from "@/modules/macro/api/workers/ingest.worker";
import { createProviderAlertWorker } from "@/modules/macro/api/workers/provider-alert.worker";
import { createProviders } from "../providers";
import { ALERT_INTERVAL_MS, TICK_INTERVAL_MS } from "./constants/intervals";

const STOP_SIGNALS = ["SIGTERM", "SIGINT"] as const;

async function mainAsync() {
  const db = await createPostgresConnectionAsync();
  const clock = createSystemClock();
  const providers = createProviders(ENV, clock);
  const jobs = composeMacroModule(db, providers, clock);
  const tick = createIngestWorker(jobs, clock);
  const features = createFeatureWorker(jobs);
  const alerts = createProviderAlertWorker(jobs);
  const controller = new AbortController();
  const { signal } = controller;
  const stop = () => controller.abort();

  async function loopAsync(name: string, run: () => Promise<number | void>, interval: number) {
    while (!signal.aborted) {
      try {
        if (await run()) {
          continue;
        }
      } catch (error) {
        console.error("macro worker tick failed", { name, error });
      }

      await setTimeout(interval, undefined, { signal }).catch(() => undefined);
    }
  }

  STOP_SIGNALS.forEach((signal) => process.once(signal, stop));

  try {
    await Promise.all([
      ...providers.ingestionProviders.map((provider) =>
        loopAsync(provider, () => tick(provider), TICK_INTERVAL_MS),
      ),
      loopAsync(
        "features",
        async () => {
          await features();
        },
        TICK_INTERVAL_MS,
      ),
      loopAsync("alerts", alerts, ALERT_INTERVAL_MS),
    ]);
  } finally {
    STOP_SIGNALS.forEach((signal) => process.removeListener(signal, stop));
    await db.$client.end();
  }
}

mainAsync().catch((error: unknown) => {
  console.error("Macro worker stopped", error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
