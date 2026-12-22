import "server-only";
import { createSupabaseClient } from "@/lib/supabase/server";

export async function getViewer(): Promise<{ email: string } | undefined> {
  const supabase = await createSupabaseClient();
  const claims = supabase && (await supabase.auth.getClaims()).data?.claims;

  return claims ? { email: claims.email ?? "Signed in" } : undefined;
}
