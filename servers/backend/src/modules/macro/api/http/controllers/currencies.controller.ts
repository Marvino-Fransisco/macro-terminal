import { Elysia, t } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { MacroTerminalPermissions } from "../../../application/common/permissions/macro-terminal-permissions";
import type { MacroCurrencies } from "../../public/macro-currencies";
import { COUNTRY_LENGTH } from "../constants/input-lengths";

export function createCurrenciesController(macro: MacroCurrencies, access: AccessPlugin) {
  return new Elysia({ prefix: "/macro/currencies" })
    .use(access)
    .get(
      "",
      async ({ request }) => apiResponses.of(await macro.getCurrencyBoardAsync(request.signal)),
      { access: hasPermission(MacroTerminalPermissions.read) },
    )
    .get(
      "/:base/:quote",
      async ({ params, request }) =>
        apiResponses.of(await macro.getCurrencyPairAsync(params, request.signal)),
      {
        access: hasPermission(MacroTerminalPermissions.read),
        params: t.Object({
          base: t.String({ maxLength: COUNTRY_LENGTH }),
          quote: t.String({ maxLength: COUNTRY_LENGTH }),
        }),
      },
    );
}
