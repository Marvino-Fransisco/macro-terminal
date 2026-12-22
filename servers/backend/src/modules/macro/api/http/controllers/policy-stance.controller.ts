import { Elysia } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { MacroTerminalPermissions } from "../../../application/common/permissions/macro-terminal-permissions";
import type { MacroTerminal } from "../../public/macro-terminal";

export function createPolicyStanceController(macro: MacroTerminal, access: AccessPlugin) {
  return new Elysia({ prefix: "/macro/policy-stance" })
    .use(access)
    .get(
      "",
      async ({ request }) => apiResponses.of(await macro.getPolicyStanceAsync(request.signal)),
      { access: hasPermission(MacroTerminalPermissions.read) },
    );
}
