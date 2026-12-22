import { Elysia, t } from "elysia";
import { allowAnonymous, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import type { MacroData } from "../../public/macro-data";
import {
  COUNTRY_LENGTH,
  DATE_LENGTH,
  FEATURE_LENGTH,
  INDICATOR_LENGTH,
} from "../constants/input-lengths";

export function createSeriesController(macro: MacroData, access: AccessPlugin) {
  return new Elysia({ prefix: "/macro/series" })
    .use(access)
    .get(
      "/:country/:indicator",
      async ({ params, query, request }) =>
        apiResponses.of(await macro.getSeriesAsync({ ...params, ...query }, request.signal)),
      {
        access: allowAnonymous,
        params: t.Object({
          country: t.String({ maxLength: COUNTRY_LENGTH }),
          indicator: t.String({ maxLength: INDICATOR_LENGTH }),
        }),
        query: t.Object({
          from: t.Optional(t.String({ maxLength: DATE_LENGTH })),
          to: t.Optional(t.String({ maxLength: DATE_LENGTH })),
          feature: t.Optional(t.String({ maxLength: FEATURE_LENGTH })),
          asOf: t.Optional(t.String({ maxLength: DATE_LENGTH })),
        }),
      },
    );
}
