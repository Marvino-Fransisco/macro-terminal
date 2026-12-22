import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { toSafePath } from "@/lib/safe-path";
import { exchangeCode } from "@/modules/authentication";

export async function GET({ nextUrl: { searchParams } }: NextRequest) {
  const isSignedIn = await exchangeCode(searchParams.get("code"));

  redirect(isSignedIn ? toSafePath(searchParams.get("next")) : "/login?error=link");
}
