export type Point = { periodDate: string; value: number };
export type Factor = {
  key: string;
  name: string;
  unit: string;
  decimals: number;
  weight: number;
  reason: string;
  latest: Point | null;
  percentile: number | null;
};
export type Currency = {
  iso3: string;
  name: string;
  currency: string | null;
  isMajor: boolean;
  peg: string | null;
  score: number | null;
  factors: Factor[];
};
export type Edge = "base" | "quote" | "even" | "unknown";
export type PairRow = Omit<Factor, "latest" | "percentile"> & { base: Point | null; quote: Point | null; edge: Edge };
export type CurrencyPair = {
  base: Currency;
  quote: Currency;
  verdict: { edge: Edge; strength: "clear" | "slight" | "none"; gap: number | null; isSameCurrency: boolean };
  rateGap: number | null;
  rows: PairRow[];
};
export type Country = { iso3: string; name: string; isAggregate: boolean };
export type History = { observations: Point[] };
