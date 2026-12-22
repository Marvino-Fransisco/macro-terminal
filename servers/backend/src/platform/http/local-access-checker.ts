import type { AccessChecker } from "./access";
import { LOCAL_CALLER_ID, LOOPBACK_HOSTS } from "./constants/loopback";

export function createLocalAccessChecker(): AccessChecker {
  const isLocalAsync = async (request: Request) =>
    LOOPBACK_HOSTS.has(new URL(request.url).hostname);

  return {
    isAuthenticatedAsync: isLocalAsync,
    hasPermissionAsync: isLocalAsync,
    getCallerIdAsync: async (request) => ((await isLocalAsync(request)) ? LOCAL_CALLER_ID : null),
  };
}
