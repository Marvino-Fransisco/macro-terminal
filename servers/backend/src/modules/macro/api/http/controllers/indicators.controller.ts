import { Elysia, t } from "elysia";
import { allowAnonymous, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import type { MacroData } from "../../public/macro-data";
import { CATEGORY_LENGTH } from "../constants/input-lengths";

export function createIndicatorsController(macro: MacroData, access: AccessPlugin) {
  return new Elysia({ prefix: "/macro/indicators" })
    .use(access)
    .get(
      "",
      async ({ query, request }) =>
        apiResponses.of(await macro.listIndicatorsAsync(query.category, request.signal)),
      {
        access: allowAnonymous,
        query: t.Object({ category: t.Optional(t.String({ maxLength: CATEGORY_LENGTH })) }),
      },
    );
}
