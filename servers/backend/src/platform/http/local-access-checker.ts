import type { AccessChecker } from "./access";
import { LOOPBACK_HOSTS } from "./constants/loopback";

export function createLocalAccessChecker(): AccessChecker {
  const isLocalAsync = async (request: Request) =>
    LOOPBACK_HOSTS.has(new URL(request.url).hostname);

  return { isAuthenticatedAsync: isLocalAsync, hasPermissionAsync: isLocalAsync };
}
