import {
  Banknote,
  Bell,
  Bird,
  Bitcoin,
  BookOpen,
  Building2,
  Calculator,
  CalendarClock,
  CalendarDays,
  CandlestickChart,
  ChartPie,
  CloudSun,
  DollarSign,
  Fuel,
  Gauge,
  Gem,
  GitFork,
  Landmark,
  LayoutDashboard,
  ListChecks,
  ListFilter,
  Megaphone,
  Newspaper,
  NotebookPen,
  Scale,
  Smile,
  Spline,
  Star,
  Sunrise,
  Tags,
  Trophy,
  Users,
  Wallet,
} from "lucide-react";

export const NAVIGATION = [
  {
    label: "My desk",
    items: [
      { href: "/today", label: "Today", icon: Sunrise },
      { href: "/dashboard", label: "My dashboard", icon: LayoutDashboard },
      { href: "/watchlist", label: "Watchlist", icon: Star },
      { href: "/alerts", label: "Alerts", icon: Bell },
      { href: "/journal", label: "Trade journal", icon: NotebookPen },
      { href: "/guide", label: "Guide", icon: BookOpen },
    ],
  },
  {
    label: "US economy",
    items: [
      { href: "/macro", label: "Signals", icon: Gauge },
      { href: "/macro/indicators", label: "All indicators", icon: ListChecks },
      { href: "/macro/fed", label: "Fed: hawkish or dovish", icon: Bird },
      { href: "/macro/scenarios", label: "Scenarios", icon: GitFork },
      { href: "/yield-curve", label: "Yield curve", icon: Spline },
    ],
  },
  {
    label: "Stocks",
    items: [
      { href: "/stocks", label: "Stock weather", icon: CloudSun },
      { href: "/stocks/sectors", label: "Sector playbook", icon: ChartPie },
      { href: "/stocks/releases", label: "Release days", icon: Megaphone },
      { href: "/stocks/valuation", label: "Valuation", icon: Tags },
      { href: "/stocks/mood", label: "Market mood", icon: Smile },
      { href: "/stocks/company", label: "Company lookup", icon: Building2 },
      { href: "/stocks/screener", label: "Screener", icon: ListFilter },
      { href: "/stocks/earnings", label: "Results calendar", icon: CalendarClock },
      { href: "/stocks/funds", label: "Big funds", icon: Wallet },
      { href: "/stocks/position-size", label: "Position size", icon: Calculator },
    ],
  },
  {
    label: "Currencies and gold",
    items: [
      { href: "/currencies", label: "Currency strength", icon: Trophy },
      { href: "/currencies/compare", label: "Compare countries", icon: Scale },
      { href: "/central-banks", label: "Central banks", icon: Landmark },
      { href: "/positioning", label: "Trader positioning", icon: Users },
      { href: "/dollar", label: "Dollar weather", icon: DollarSign },
      { href: "/gold", label: "Gold weather", icon: Gem },
    ],
  },
  {
    label: "Markets",
    items: [
      { href: "/bonds", label: "Bond weather", icon: Banknote },
      { href: "/commodities", label: "Oil weather", icon: Fuel },
      { href: "/crypto", label: "Crypto weather", icon: Bitcoin },
      { href: "/markets", label: "Price charts", icon: CandlestickChart },
      { href: "/calendar", label: "Economic calendar", icon: CalendarDays },
      { href: "/news", label: "News", icon: Newspaper },
    ],
  },
];

const PAIRS = [
  { base: "USA", quote: "EMU", label: "US and euro area" },
  { base: "USA", quote: "DEU", label: "US and Germany" },
  { base: "USA", quote: "GBR", label: "US and United Kingdom" },
  { base: "USA", quote: "JPN", label: "US and Japan" },
  { base: "USA", quote: "CHN", label: "US and China" },
  { base: "USA", quote: "IDN", label: "US and Indonesia" },
];

export const COMMANDS = [
  ...NAVIGATION.flatMap(({ label: group, items }) =>
    items.map(({ href, label }) => ({ id: href, label, group, keywords: [group, href] })),
  ),
  ...PAIRS.map(({ base, quote, label }) => ({
    id: `/currencies/compare?base=${base}&quote=${quote}`,
    label,
    group: "Compare",
    keywords: [base, quote],
  })),
];

export function activePath(pathname: string): string | undefined {
  return NAVIGATION.flatMap(({ items }) => items.map(({ href }) => href))
    .filter((href) => pathname === href || pathname.startsWith(`${href}/`))
    .toSorted((a, b) => b.length - a.length)[0];
}
