import { Elysia, t } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { EquityPermissions } from "../../../application/common/permissions/equity-permissions";
import type { EquityResearch } from "../../public/equity-research";

const earningsQuery = t.Object({ tickers: t.String() });

export function createEarningsController(equity: EquityResearch, access: AccessPlugin) {
  const read = hasPermission(EquityPermissions.read);

  return new Elysia({ prefix: "/equity/earnings" })
    .use(access)
    .get(
      "",
      async ({ query, request }) =>
        apiResponses.of(await equity.listEarningsAsync(query.tickers, request.signal)),
      { access: read, query: earningsQuery },
    );
}
