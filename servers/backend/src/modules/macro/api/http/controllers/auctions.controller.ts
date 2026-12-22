import { Elysia } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { MacroTerminalPermissions } from "../../../application/common/permissions/macro-terminal-permissions";
import type { MacroMarkets } from "../../public/macro-markets";

export function createAuctionsController(macro: MacroMarkets, access: AccessPlugin) {
  return new Elysia({ prefix: "/macro/auctions" })
    .use(access)
    .get(
      "",
      async ({ request }) => apiResponses.of(await macro.listAuctionsAsync(request.signal)),
      {
        access: hasPermission(MacroTerminalPermissions.read),
      },
    );
}
