import type { Env } from "@/platform/configuration/configurations/env.options";
import type { AccessChecker } from "@/platform/http/access";
import { createDenyAllAccessChecker } from "@/platform/http/deny-all-access-checker";
import { createLocalAccessChecker } from "@/platform/http/local-access-checker";
import { createSupabaseAccessChecker } from "@/platform/http/supabase-access-checker";

export function createAccessChecker({
  LOCAL_ACCESS,
  SUPABASE_URL,
}: Pick<Env, "LOCAL_ACCESS" | "SUPABASE_URL">): AccessChecker {
  if (LOCAL_ACCESS) {
    return createLocalAccessChecker();
  }

  return SUPABASE_URL ? createSupabaseAccessChecker(SUPABASE_URL) : createDenyAllAccessChecker();
}
