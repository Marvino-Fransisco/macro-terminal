import { Elysia } from "elysia";
import type { MacroData } from "@/modules/macro/api/public/macro-data";
import type { MacroTerminal } from "@/modules/macro/api/public/macro-terminal";
import { createTerminalController } from "@/modules/macro/api/http/controllers/terminal.controller";
import { createCalendarController } from "@/modules/macro/api/http/controllers/calendar.controller";
import { createCompareController } from "@/modules/macro/api/http/controllers/compare.controller";
import { createCountriesController } from "@/modules/macro/api/http/controllers/countries.controller";
import { createIndicatorsController } from "@/modules/macro/api/http/controllers/indicators.controller";
import { createOverviewController } from "@/modules/macro/api/http/controllers/overview.controller";
import { createSeriesController } from "@/modules/macro/api/http/controllers/series.controller";
import { createAccessPlugin, type AccessChecker } from "@/platform/http/access";
import { httpErrorPlugin } from "@/platform/http/http-error.plugin";

export interface HttpRouterDependencies {
  readonly prefix: string;
  readonly macro: MacroData & MacroTerminal;
  readonly checker: AccessChecker;
}

export function createHttpRouter({ prefix, macro, checker }: HttpRouterDependencies) {
  const access = createAccessPlugin(checker);

  const macroRoutes = new Elysia({ prefix: "/macro" })
    .use(createCountriesController(macro, access))
    .use(createIndicatorsController(macro, access))
    .use(createSeriesController(macro, access))
    .use(createOverviewController(macro, access))
    .use(createCompareController(macro, access))
    .use(createCalendarController(macro, access))
    .use(createTerminalController(macro, access));

  return new Elysia({ prefix }).use(httpErrorPlugin).use(macroRoutes);
}
