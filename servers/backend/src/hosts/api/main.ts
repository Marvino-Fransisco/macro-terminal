import { Elysia } from "elysia";
import { ENV } from "@/platform/configuration/configurations/env.options";
import { createSupabaseConnectionAsync } from "@/platform/persistence/supabase/supabase.connection";
import { composeMacroModule } from "@/modules/macro/infrastructure/macro.registration";
import { createProviders } from "../providers";
import { LOOPBACK_ADDRESS } from "@/platform/http/constants/loopback";
import { createLocalAccessChecker } from "@/platform/http/local-access-checker";
import { createDenyAllAccessChecker } from "@/platform/http/deny-all-access-checker";
import { createSystemClock } from "@/platform/time/system-clock";
import { createHttpRouter } from "./http.router";

async function mainAsync() {
  const db = await createSupabaseConnectionAsync();
  const macro = composeMacroModule(db, createProviders(ENV), createSystemClock());
  const checker = ENV.LOCAL_ACCESS ? createLocalAccessChecker() : createDenyAllAccessChecker();
  const app = new Elysia().use(createHttpRouter({ prefix: ENV.API_PREFIX, macro, checker }));

  try {
    app.listen(ENV.LOCAL_ACCESS ? { port: ENV.PORT, hostname: LOOPBACK_ADDRESS } : ENV.PORT);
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
      stopAsync().catch((error: unknown) => {
        console.error("API shutdown failed", error);
        process.exitCode = 1;
      });
    });
  }
}

mainAsync().catch((error: unknown) => {
  console.error(
    "Macro API failed to start",
    error instanceof Error ? error.message : String(error),
  );

  process.exitCode = 1;
});
