import { Elysia, t } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { MacroTerminalPermissions } from "../../../application/common/permissions/macro-terminal-permissions";
import type { MacroTerminal } from "../../public/macro-terminal";
import { COUNTRY_LENGTH, DATE_LENGTH, METRIC_LENGTH } from "../constants/input-lengths";

const countryParams = t.Object({ country: t.String({ maxLength: COUNTRY_LENGTH }) });

export function createTerminalController(macro: MacroTerminal, access: AccessPlugin) {
  return new Elysia({ prefix: "/macro/terminal" })
    .use(access)
    .get(
      "/:country",
      async ({ params, request }) =>
        apiResponses.of(await macro.getTerminalAsync(params.country, request.signal)),
      { access: hasPermission(MacroTerminalPermissions.read), params: countryParams },
    )
    .get(
      "/:country/history",
      async ({ params, query, request }) =>
        apiResponses.of(await macro.getMetricHistoryAsync({ ...params, ...query }, request.signal)),
      {
        access: hasPermission(MacroTerminalPermissions.read),
        params: countryParams,
        query: t.Object({
          code: t.String({ maxLength: METRIC_LENGTH }),
          from: t.Optional(t.String({ maxLength: DATE_LENGTH })),
        }),
      },
    )
    .get(
      "/:country/indicators",
      async ({ params, request }) =>
        apiResponses.of(await macro.getIndicatorBoardAsync(params.country, request.signal)),
      { access: hasPermission(MacroTerminalPermissions.read), params: countryParams },
    )
    .get(
      "/:country/yield-curve",
      async ({ params, request }) =>
        apiResponses.of(await macro.getYieldCurveAsync(params.country, request.signal)),
      { access: hasPermission(MacroTerminalPermissions.read), params: countryParams },
    )
    .post(
      "/:country/refresh",
      async ({ params, request }) =>
        apiResponses.of(await macro.refreshSeriesAsync(params.country, request.signal)),
      { access: hasPermission(MacroTerminalPermissions.refresh), params: countryParams },
    );
}
