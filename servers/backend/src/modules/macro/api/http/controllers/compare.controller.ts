import { Elysia, t } from "elysia";
import { allowAnonymous, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import type { MacroData } from "../../public/macro-data";
import {
  COUNTRY_LIST_LENGTH,
  DATE_LENGTH,
  INDICATOR_LENGTH,
  LIST_SEPARATOR,
} from "../constants/input-lengths";

export function createCompareController(macro: MacroData, access: AccessPlugin) {
  return new Elysia({ prefix: "/macro/compare" })
    .use(access)
    .get(
      "",
      async ({ query, request }) =>
        apiResponses.of(
          await macro.compareSeriesAsync(
            { ...query, countries: query.countries.split(LIST_SEPARATOR) },
            request.signal,
          ),
        ),
      {
        access: allowAnonymous,
        query: t.Object({
          from: t.Optional(t.String({ maxLength: DATE_LENGTH })),
          to: t.Optional(t.String({ maxLength: DATE_LENGTH })),
          indicator: t.String({ maxLength: INDICATOR_LENGTH }),
          countries: t.String({ maxLength: COUNTRY_LIST_LENGTH }),
        }),
      },
    );
}
