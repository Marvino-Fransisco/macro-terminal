import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isPrivatePath } from "../private-paths";
import { supabaseConfig } from "./config";

export async function refreshSession(request: NextRequest): Promise<NextResponse> {
  let response = NextResponse.next({ request });

  if (!supabaseConfig) {
    return response;
  }

  const supabase = createServerClient(supabaseConfig.url, supabaseConfig.key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (items, headers) => {
        items.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        items.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const { pathname, search } = request.nextUrl;

  if (data?.claims || !isPrivatePath(pathname)) {
    return response;
  }

  const login = request.nextUrl.clone();

  login.pathname = "/login";
  login.search = new URLSearchParams({ next: `${pathname}${search}` }).toString();

  const redirect = NextResponse.redirect(login);

  response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));

  return redirect;
}
