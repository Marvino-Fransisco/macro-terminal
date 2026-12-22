import { Elysia } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { EquityPermissions } from "../../../application/common/permissions/equity-permissions";
import type { EquityResearch } from "../../public/equity-research";

export function createScreenerController(equity: EquityResearch, access: AccessPlugin) {
  return new Elysia({ prefix: "/equity/screener" })
    .use(access)
    .get(
      "",
      async ({ request }) => apiResponses.of(await equity.getScreenerAsync(request.signal)),
      {
        access: hasPermission(EquityPermissions.read),
      },
    );
}
