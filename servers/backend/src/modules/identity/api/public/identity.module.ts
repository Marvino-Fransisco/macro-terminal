import type { createRegisterHandler } from "../../application/user-credentials/commands/register.handler";
import type { IdentityAccounts } from "./identity-accounts";

export function createIdentityModule(
  register: ReturnType<typeof createRegisterHandler>,
): IdentityAccounts {
  return {
    registerAsync: (request, signal) => register.handleAsync(request, signal),
  };
}
