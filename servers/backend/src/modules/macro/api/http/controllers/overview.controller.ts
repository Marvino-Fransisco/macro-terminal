import { Elysia, t } from "elysia";
import { allowAnonymous, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import type { MacroData } from "../../public/macro-data";
import { COUNTRY_LENGTH } from "../constants/input-lengths";

export function createOverviewController(macro: MacroData, access: AccessPlugin) {
  return new Elysia({ prefix: "/macro/overview" })
    .use(access)
    .get(
      "/:country",
      async ({ params, request }) =>
        apiResponses.of(await macro.getOverviewAsync(params.country, request.signal)),
      {
        access: allowAnonymous,
        params: t.Object({ country: t.String({ maxLength: COUNTRY_LENGTH }) }),
      },
    );
}
