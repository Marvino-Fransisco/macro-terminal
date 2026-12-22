import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from "jose";
import type { AccessChecker } from "./access";
import {
  AUTHORIZATION_HEADER,
  BEARER_PATTERN,
  JWT_ALGORITHMS,
  SIGNED_IN_AUDIENCE,
  SUPABASE_ISSUER_PATH,
  SUPABASE_KEYS_PATH,
} from "./constants/supabase";

export function createSupabaseAccessChecker(
  projectUrl: string,
  keys: JWTVerifyGetKey = createRemoteJWKSet(new URL(SUPABASE_KEYS_PATH, projectUrl)),
): AccessChecker {
  const issuer = new URL(SUPABASE_ISSUER_PATH, projectUrl).toString();

  const getCallerIdAsync = async (request: Request) => {
    const [, token] = BEARER_PATTERN.exec(request.headers.get(AUTHORIZATION_HEADER) ?? "") ?? [];

    if (!token) {
      return null;
    }

    try {
      const { payload } = await jwtVerify(token, keys, {
        issuer,
        audience: SIGNED_IN_AUDIENCE,
        algorithms: [...JWT_ALGORITHMS],
      });

      return typeof payload.sub === "string" && payload.is_anonymous !== true ? payload.sub : null;
    } catch {
      return null;
    }
  };

  const isSignedInAsync = async (request: Request) => (await getCallerIdAsync(request)) !== null;

  return {
    isAuthenticatedAsync: isSignedInAsync,
    hasPermissionAsync: isSignedInAsync,
    getCallerIdAsync,
  };
}
