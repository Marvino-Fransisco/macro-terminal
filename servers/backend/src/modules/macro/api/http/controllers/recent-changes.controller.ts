import { Elysia, t } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { MacroTerminalPermissions } from "../../../application/common/permissions/macro-terminal-permissions";
import type { MacroTerminal } from "../../public/macro-terminal";

const daysQuery = t.Object({ days: t.Optional(t.Integer({ minimum: 1 })) });

export function createRecentChangesController(macro: MacroTerminal, access: AccessPlugin) {
  return new Elysia({ prefix: "/macro/recent-changes" })
    .use(access)
    .get(
      "",
      async ({ query, request }) =>
        apiResponses.of(await macro.getRecentChangesAsync(query.days, request.signal)),
      {
        access: hasPermission(MacroTerminalPermissions.read),
        query: daysQuery,
      },
    );
}
