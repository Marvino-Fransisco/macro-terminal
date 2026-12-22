import { Elysia } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { MacroTerminalPermissions } from "../../../application/common/permissions/macro-terminal-permissions";
import type { MacroStocks } from "../../public/macro-stocks";

export function createStockWeatherController(macro: MacroStocks, access: AccessPlugin) {
  return new Elysia({ prefix: "/macro/stock-weather" })
    .use(access)
    .get(
      "",
      async ({ request }) => apiResponses.of(await macro.getStockWeatherAsync(request.signal)),
      { access: hasPermission(MacroTerminalPermissions.read) },
    );
}
