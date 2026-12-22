"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { toSafePath } from "@/lib/safe-path";
import { createSupabaseClient } from "@/lib/supabase/server";
import { NOT_CONFIGURED, toAuthMessage } from "../lib/auth-messages";
import type { AuthState } from "./types";

const MIN_PASSWORD_LENGTH = 8;

const fail = (message: string): AuthState => ({ status: "error", message });
const read = (form: FormData, name: string) => String(form.get(name) ?? "");

async function callbackUrl(next: string) {
  const url = new URL("/auth/callback", (await headers()).get("origin") ?? "http://127.0.0.1:3001");

  url.searchParams.set("next", next);

  return url.toString();
}

export async function logIn(_: AuthState, form: FormData): Promise<AuthState> {
  const supabase = await createSupabaseClient();

  if (!supabase) {
    return fail(NOT_CONFIGURED);
  }

  const { error } = await supabase.auth.signInWithPassword({
    email: read(form, "email").trim(),
    password: read(form, "password"),
  });

  if (error) {
    return fail(toAuthMessage(error.code));
  }

  revalidatePath("/", "layout");
  redirect(toSafePath(form.get("next")));
}

export async function signUp(_: AuthState, form: FormData): Promise<AuthState> {
  const supabase = await createSupabaseClient();
  const password = read(form, "password");

  if (!supabase) {
    return fail(NOT_CONFIGURED);
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    return fail(`Use at least ${MIN_PASSWORD_LENGTH} characters.`);
  }

  const { data, error } = await supabase.auth.signUp({
    email: read(form, "email").trim(),
    password,
    options: { emailRedirectTo: await callbackUrl("/macro") },
  });

  if (error) {
    return fail(toAuthMessage(error.code));
  }

  if (data.session) {
    revalidatePath("/", "layout");
    redirect("/macro");
  }

  return { status: "sent", message: "Check your inbox and open the link to finish. Already have an account? Log in." };
}

export async function continueWithGoogle(_: AuthState, form: FormData): Promise<AuthState> {
  const supabase = await createSupabaseClient();

  if (!supabase) {
    return fail(NOT_CONFIGURED);
  }

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: await callbackUrl(toSafePath(form.get("next"))) },
  });

  if (error) {
    return fail(toAuthMessage(error.code));
  }

  redirect(data.url);
}

export async function sendResetLink(_: AuthState, form: FormData): Promise<AuthState> {
  const supabase = await createSupabaseClient();

  if (!supabase) {
    return fail(NOT_CONFIGURED);
  }

  const { error } = await supabase.auth.resetPasswordForEmail(read(form, "email").trim(), {
    redirectTo: await callbackUrl("/update-password"),
  });

  return error
    ? fail(toAuthMessage(error.code))
    : { status: "sent", message: "If this email has an account, a link to choose a new password is on its way." };
}

export async function updatePassword(_: AuthState, form: FormData): Promise<AuthState> {
  const supabase = await createSupabaseClient();
  const password = read(form, "password");

  if (!supabase) {
    return fail(NOT_CONFIGURED);
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    return fail(`Use at least ${MIN_PASSWORD_LENGTH} characters.`);
  }

  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    return fail(toAuthMessage(error.code));
  }

  redirect("/macro");
}

export async function logOut() {
  const supabase = await createSupabaseClient();

  await supabase?.auth.signOut({ scope: "local" });
  revalidatePath("/", "layout");
  redirect("/login");
}
