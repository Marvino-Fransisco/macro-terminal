const BASE = "http://internal";

export function toSafePath(value: unknown, fallback = "/macro"): string {
  if (typeof value !== "string" || !value.startsWith("/") || !URL.canParse(value, BASE)) {
    return fallback;
  }

  const { origin, pathname, search } = new URL(value, BASE);

  return origin === BASE && !pathname.startsWith("//") ? `${pathname}${search}` : fallback;
}
