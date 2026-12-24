import { Elysia } from "elysia";
import { ENV } from "@/platform/configuration/configurations/env.options";
import { createPostgresConnectionAsync } from "@/platform/persistence/postgres/postgres.connection";
import { composeMacroModule } from "@/modules/macro/infrastructure/macro.registration";
import { createProviders } from "../providers";
import { LOOPBACK_ADDRESS } from "@/platform/http/constants/loopback";
import { composeNewsModule } from "@/modules/news/infrastructure/news.registration";
import { composePositioningModule } from "@/modules/positioning/infrastructure/positioning.registration";
import { composeEquityModule } from "@/modules/equity/infrastructure/equity.registration";
import { createAccessChecker } from "./access-checker";
import { createSystemClock } from "@/platform/time/system-clock";
import { createHttpRouter } from "./http.router";
import { composeWorkspaceModule } from "@/modules/workspace/infrastructure/workspace.registration";

async function mainAsync() {
  const db = await createPostgresConnectionAsync();
  const clock = createSystemClock();

  const workspace = composeWorkspaceModule(db, clock);

  const app = new Elysia().use(
    createHttpRouter({
      prefix: ENV.API_PREFIX,
      macro: composeMacroModule(db, createProviders(ENV, clock), clock),
      news: composeNewsModule(clock),
      positioning: composePositioningModule(ENV.CFTC_API_URL, clock),
      checker: createAccessChecker(ENV),
      workspace,
      equity: composeEquityModule(
        ENV.SEC_DATA_URL,
        ENV.SEC_ARCHIVE_URL,
        ENV.SEC_USER_AGENT,
        clock,
        ENV.TIINGO_API_KEY ? { url: ENV.TIINGO_URL, key: ENV.TIINGO_API_KEY } : undefined,
      ),
    }),
  );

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
