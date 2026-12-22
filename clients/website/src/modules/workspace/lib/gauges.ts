export const GAUGE_PREFIX = "gauge:";

export const GAUGES = [
  { key: "fed", name: "Fed: hawkish or dovish", href: "/macro/fed", path: "/macro/policy-stance", isNested: true },
  { key: "stock-weather", name: "Stock weather", href: "/stocks", path: "/macro/stock-weather", isNested: false },
  { key: "valuation", name: "Stock valuation", href: "/stocks/valuation", path: "/macro/valuation", isNested: false },
  { key: "mood", name: "Market mood", href: "/stocks/mood", path: "/macro/market-mood", isNested: true },
  { key: "gold", name: "Gold weather", href: "/gold", path: "/macro/market-weather/gold", isNested: false },
  { key: "dollar", name: "Dollar weather", href: "/dollar", path: "/macro/market-weather/dollar", isNested: false },
  { key: "bonds", name: "Bond weather", href: "/bonds", path: "/macro/market-weather/bonds", isNested: false },
] as const;
