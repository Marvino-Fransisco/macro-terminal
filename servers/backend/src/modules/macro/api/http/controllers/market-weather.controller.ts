import { Elysia, t } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { MacroTerminalPermissions } from "../../../application/common/permissions/macro-terminal-permissions";
import type { MacroMarkets } from "../../public/macro-markets";

const marketParams = t.Object({ market: t.String({ maxLength: 20 }) });

export function createMarketWeatherController(macro: MacroMarkets, access: AccessPlugin) {
  return new Elysia({ prefix: "/macro/market-weather" })
    .use(access)
    .get(
      "/:market",
      async ({ params, request }) =>
        apiResponses.of(await macro.getMarketWeatherAsync(params.market, request.signal)),
      { access: hasPermission(MacroTerminalPermissions.read), params: marketParams },
    );
}
