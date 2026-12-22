import { Elysia, t } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { EquityPermissions } from "../../../application/common/permissions/equity-permissions";
import type { EquityResearch } from "../../public/equity-research";

const tickerParams = t.Object({ ticker: t.String() });

export function createCompaniesController(equity: EquityResearch, access: AccessPlugin) {
  const read = hasPermission(EquityPermissions.read);

  return new Elysia({ prefix: "/equity/companies" })
    .use(access)
    .get(
      "/:ticker",
      async ({ params, request }) =>
        apiResponses.of(await equity.getCompanyAsync(params.ticker, request.signal)),
      { access: read, params: tickerParams },
    )
    .get(
      "/:ticker/insider-trades",
      async ({ params, request }) =>
        apiResponses.of(await equity.listInsiderTradesAsync(params.ticker, request.signal)),
      { access: read, params: tickerParams },
    );
}
