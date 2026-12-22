import { Elysia } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { PositioningPermissions } from "../../../application/common/permissions/positioning-permissions";
import type { PositioningReports } from "../../public/positioning-reports";

export function createPositioningController(reports: PositioningReports, access: AccessPlugin) {
  return new Elysia({ prefix: "/positioning" })
    .use(access)
    .get(
      "",
      async ({ request }) => apiResponses.of(await reports.listPositionsAsync(request.signal)),
      { access: hasPermission(PositioningPermissions.read) },
    );
}
