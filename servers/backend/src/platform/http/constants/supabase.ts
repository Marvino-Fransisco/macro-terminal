export const SUPABASE_ISSUER_PATH = "/auth/v1";
export const SUPABASE_KEYS_PATH = "/auth/v1/.well-known/jwks.json";
export const AUTHORIZATION_HEADER = "authorization";
export const SIGNED_IN_AUDIENCE = "authenticated";
export const JWT_ALGORITHMS = ["ES256", "RS256"] as const;
export const BEARER_PATTERN = /^Bearer ([\w-]+\.[\w-]+\.[\w-]+)$/i;
