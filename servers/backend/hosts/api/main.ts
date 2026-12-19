import { Elysia } from "elysia";
import { ENV } from "@/platform/configuration/configurations/env.options";
import { createSupabaseConnectionAsync } from "@/platform/persistence/supabase/supabase.connection";
import { composeMacroModule } from "@/modules/macro/infrastructure/macro.registration";
import { createProviderRegistry } from "@/modules/macro/infrastructure/providers/provider-registry";
import { createDenyAllAccessChecker } from "@/platform/http/deny-all-access-checker";
import { createSystemClock } from "@/platform/time/system-clock";
import { createHttpRouter } from "./http.router";

async function mainAsync() {
  const db = await createSupabaseConnectionAsync();
  const macro = composeMacroModule(db, createProviderRegistry({}), createSystemClock());
  const app = new Elysia().use(createHttpRouter({ prefix: ENV.API_PREFIX, macro, checker: createDenyAllAccessChecker() }));

  try {
    app.listen(ENV.PORT);
  } catch (error) {
    await db.$client.end();
    throw error;
  }

  console.info(`Macro API listening on port ${ENV.PORT}`);

  const stopAsync = async () => {
    await app.stop();
    await db.$client.end();
  };

  for (const signal of ["SIGINT", "SIGTERM"] as const) {
    process.once(signal, () => {
      stopAsync().catch((error: unknown) => { console.error("API shutdown failed", error); process.exitCode = 1; });
    });
  }
}

mainAsync().catch((error: unknown) => {
  console.error("Macro API failed to start", error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
