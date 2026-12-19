import { Elysia } from "elysia";
import { ENV } from "@/platform/configuration/configurations/env.options";
import { createSupabaseConnection } from "@/platform/persistence/supabase/supabase.connection";
import { createMacroRepository } from "@/modules/macro/infrastructure/postgresql/repositories/macro-repository";
import { createGetMacro } from "@/modules/macro/application/common/queries/get-macro.handler";
import { createHttpRouter } from "./http.router";

async function main() {
  const db = await createSupabaseConnection();
  const app = new Elysia().use(createHttpRouter({ prefix: ENV.API_PREFIX, macro: createGetMacro(createMacroRepository(db)) }));

  try {
    app.listen(ENV.PORT);
  } catch (error) {
    await db.$client.end();
    throw error;
  }

  console.info(`Macro API listening on port ${ENV.PORT}`);

  const stop = async () => {
    await app.stop();
    await db.$client.end();
  };

  for (const signal of ["SIGINT", "SIGTERM"] as const) {
    process.once(signal, () => {
      stop().catch((error: unknown) => { console.error("API shutdown failed", error); process.exitCode = 1; });
    });
  }
}

main().catch((error: unknown) => {
  console.error("Macro API failed to start", error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
