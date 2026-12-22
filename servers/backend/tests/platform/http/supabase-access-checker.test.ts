import { beforeAll, expect, test } from "bun:test";
import { createLocalJWKSet, exportJWK, generateKeyPair, SignJWT } from "jose";
import type { AccessChecker } from "@/platform/http/access";
import { createSupabaseAccessChecker } from "@/platform/http/supabase-access-checker";

const PROJECT_URL = "https://project.supabase.test";
let privateKey: CryptoKey;
let foreignKey: CryptoKey;
let checker: AccessChecker;

beforeAll(async () => {
  const pair = await generateKeyPair("ES256");
  const jwk = { ...(await exportJWK(pair.publicKey)), alg: "ES256", kid: "one" };

  privateKey = pair.privateKey;
  foreignKey = (await generateKeyPair("ES256")).privateKey;
  checker = createSupabaseAccessChecker(PROJECT_URL, createLocalJWKSet({ keys: [jwk] }));
});

async function allowsAsync({
  key = privateKey,
  issuer = `${PROJECT_URL}/auth/v1`,
  audience = "authenticated",
  expires = "1h",
  claims = {},
}: {
  key?: CryptoKey;
  issuer?: string;
  audience?: string;
  expires?: string;
  claims?: Record<string, unknown>;
}) {
  const token = await new SignJWT(claims)
    .setProtectedHeader({ alg: "ES256", kid: "one" })
    .setSubject("user")
    .setIssuer(issuer)
    .setAudience(audience)
    .setExpirationTime(expires)
    .sign(key);

  return checker.isAuthenticatedAsync(
    new Request("https://api.test", { headers: { authorization: `Bearer ${token}` } }),
  );
}

test("a signed-in user of this project is allowed", async () => {
  expect(await allowsAsync({})).toBe(true);
});

test("a forged, foreign, expired or anonymous token is refused", async () => {
  expect(await allowsAsync({ key: foreignKey })).toBe(false);
  expect(await allowsAsync({ issuer: "https://other.supabase.test/auth/v1" })).toBe(false);
  expect(await allowsAsync({ audience: "anon" })).toBe(false);
  expect(await allowsAsync({ expires: "-1h" })).toBe(false);
  expect(await allowsAsync({ claims: { is_anonymous: true } })).toBe(false);
});

test("a request without a token is refused", async () => {
  expect(await checker.isAuthenticatedAsync(new Request("https://api.test"))).toBe(false);
});
