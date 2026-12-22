import "server-only";
import { createSupabaseClient } from "@/lib/supabase/server";

export async function exchangeCode(code: string | null): Promise<boolean> {
  const supabase = await createSupabaseClient();

  if (!supabase || !code) {
    return false;
  }

  return !(await supabase.auth.exchangeCodeForSession(code)).error;
}
