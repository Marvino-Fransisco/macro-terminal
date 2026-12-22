import { Elysia } from "elysia";
import { allowAnonymous, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import type { MacroData } from "../../public/macro-data";

export function createCountriesController(macro: MacroData, access: AccessPlugin) {
  return new Elysia({ prefix: "/macro/countries" })
    .use(access)
    .get(
      "",
      async ({ request }) => apiResponses.of(await macro.listCountriesAsync(request.signal)),
      {
        access: allowAnonymous,
      },
    );
}
