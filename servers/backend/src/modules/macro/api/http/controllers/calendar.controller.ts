import { Elysia, t } from "elysia";
import { allowAnonymous, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import type { MacroData } from "../../public/macro-data";
import { COUNTRY_LENGTH, DATE_LENGTH } from "../constants/input-lengths";

export function createCalendarController(macro: MacroData, access: AccessPlugin) {
  return new Elysia({ prefix: "/macro/calendar" })
    .use(access)
    .get(
      "",
      async ({ query, request }) =>
        apiResponses.of(await macro.getCalendarAsync(query, request.signal)),
      {
        access: allowAnonymous,
        query: t.Object({
          from: t.String({ maxLength: DATE_LENGTH }),
          to: t.String({ maxLength: DATE_LENGTH }),
          country: t.Optional(t.String({ maxLength: COUNTRY_LENGTH })),
        }),
      },
    );
}
