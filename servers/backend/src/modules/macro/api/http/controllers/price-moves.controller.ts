import { Elysia, t } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { MacroTerminalPermissions } from "../../../application/common/permissions/macro-terminal-permissions";
import type { MacroMarkets } from "../../public/macro-markets";

const groupParams = t.Object({ group: t.String({ maxLength: 20 }) });

export function createPriceMovesController(macro: MacroMarkets, access: AccessPlugin) {
  return new Elysia({ prefix: "/macro/price-moves" })
    .use(access)
    .get(
      "/:group",
      async ({ params, request }) =>
        apiResponses.of(await macro.getPriceMovesAsync(params.group, request.signal)),
      { access: hasPermission(MacroTerminalPermissions.read), params: groupParams },
    );
}
