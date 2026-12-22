const PRIVATE_PATHS = [
  "/macro",
  "/currencies",
  "/central-banks",
  "/yield-curve",
  "/positioning",
  "/gold",
  "/bonds",
  "/commodities",
  "/crypto",
  "/dollar",
  "/stocks",
  "/markets",
  "/news",
  "/calendar",
  "/today",
  "/dashboard",
  "/watchlist",
  "/alerts",
  "/journal",
  "/guide",
  "/update-password",
];

export const isPrivatePath = (pathname: string) =>
  PRIVATE_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
