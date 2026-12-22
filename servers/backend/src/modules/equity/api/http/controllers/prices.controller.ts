import { Elysia, t } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { EquityPermissions } from "../../../application/common/permissions/equity-permissions";
import type { EquityResearch } from "../../public/equity-research";

const pricesQuery = t.Object({ tickers: t.String() });

export function createPricesController(equity: EquityResearch, access: AccessPlugin) {
  return new Elysia({ prefix: "/equity/prices" })
    .use(access)
    .get(
      "",
      async ({ query, request }) =>
        apiResponses.of(await equity.listPricesAsync(query.tickers, request.signal)),
      { access: hasPermission(EquityPermissions.read), query: pricesQuery },
    );
}
