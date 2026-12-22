import { Elysia, t } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { EquityPermissions } from "../../../application/common/permissions/equity-permissions";
import type { EquityResearch } from "../../public/equity-research";

const idParams = t.Object({ id: t.String() });

export function createFundsController(equity: EquityResearch, access: AccessPlugin) {
  const read = hasPermission(EquityPermissions.read);

  return new Elysia({ prefix: "/equity/funds" })
    .use(access)
    .get("", async ({ request }) => apiResponses.of(await equity.listFundsAsync(request.signal)), {
      access: read,
    })
    .get(
      "/:id",
      async ({ params, request }) =>
        apiResponses.of(await equity.getFundHoldingsAsync(params.id, request.signal)),
      { access: read, params: idParams },
    );
}
