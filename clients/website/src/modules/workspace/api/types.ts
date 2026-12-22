import type { Gauge } from "@/modules/macro";

export type Pin = { kind: "indicator" | "gauge" | "chart"; reference: string };
export type Alert = { target: string; direction: "above" | "below"; threshold: number; note: string | null };
export type Profile = {
  watchlist: string[];
  pins: Pin[];
  alerts: Alert[];
  hiddenSources: string[];
  followedKeywords: string[];
  mutedKeywords: string[];
};
export type TradeConditions = {
  policyLabel: string | null;
  policyScore: number | null;
  weatherLabel: string | null;
  weatherScore: number | null;
  regime: string | null;
};
export type Trade = {
  id: string;
  symbol: string;
  side: "long" | "short";
  quantity: number;
  entryPrice: number;
  enteredOn: string;
  exitPrice: number | null;
  exitedOn: string | null;
  note: string | null;
  conditions: TradeConditions | null;
  returnPercent: number | null;
};
export type GaugeReading = { key: string; name: string; href: string; gauge: Gauge | null };
export type Reading = {
  target: string;
  name: string;
  group: string;
  value: number | null;
  unit: string;
  decimals: number;
  date: string | null;
  href: string;
};
