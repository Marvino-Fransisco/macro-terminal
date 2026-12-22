import "server-only";
import { createSupabaseClient } from "@/lib/supabase/server";

const API_URL = process.env.API_URL ?? "http://127.0.0.1:3000/api/v1";

type Envelope<T> = { data: T; error: null } | { data: null; error: { code: string; message: string } };

async function authorization(): Promise<Record<string, string>> {
  const supabase = await createSupabaseClient();
  const session = supabase && (await supabase.auth.getSession()).data.session;

  return session ? { authorization: `Bearer ${session.access_token}` } : {};
}

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    cache: "no-store",
    ...init,
    headers: { ...(init?.body ? { "content-type": "application/json" } : {}), ...(await authorization()) },
  });

  const { data, error } = (await response.json()) as Envelope<T>;

  if (error) {
    throw new Error(error.message);
  }

  return data as T;
}

export const apiSend = <T>(path: string, method: "POST" | "PUT" | "DELETE", body?: unknown) =>
  apiRequest<T>(path, { method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
