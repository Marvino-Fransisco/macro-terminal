import type { Gauge } from "@/modules/macro";
import type { Price } from "@/modules/prices";

export type Sector = { code: string; name: string; examples: string; excess: number; beatShare: number };
export type RegimePlaybook = {
  regime: number;
  name: string;
  months: number;
  episodes: number;
  market: number;
  sectors: Sector[];
};
export type SectorPlaybook = {
  current: { periodDate: string; value: number } | null;
  from: string | null;
  to: string | null;
  regimes: RegimePlaybook[];
};
export type Move = { date: string; outcome: string; move: number };
export type Summary = { count: number; average: number; upShare: number };
export type Reaction = Summary & {
  size: number;
  best: Move;
  worst: Move;
  outcomes: (Summary & { outcome: string })[];
  moves: Move[];
};
export type Release = {
  code: string;
  name: string;
  measure: string;
  nextDate: string | null;
  reaction: Reaction | null;
};
export type ReleaseReactions = {
  typicalSize: number | null;
  from: string | null;
  to: string | null;
  releases: Release[];
};
export type MarketMood = {
  gauge: Gauge;
  breadth: { month: string; months: number; rising: number; beating: number; total: number } | null;
};
export type CompanyPeriod = {
  start: string | null;
  end: string;
  revenue: number | null;
  grossProfit: number | null;
  operatingIncome: number | null;
  netIncome: number | null;
  earningsPerShare: number | null;
  operatingCashFlow: number | null;
  capitalSpending: number | null;
  freeCashFlow: number | null;
  dividends: number | null;
  buybacks: number | null;
  shares: number | null;
  assets: number | null;
  liabilities: number | null;
  equity: number | null;
  cash: number | null;
  debt: number | null;
  grossMargin: number | null;
  operatingMargin: number | null;
  netMargin: number | null;
  revenueGrowth: number | null;
  debtToEquity: number | null;
  returnOnEquity: number | null;
};
export type Earnings = {
  ticker: string;
  name: string | null;
  lastReported: string | null;
  estimatedNext: string | null;
  history: string[];
};
export type Filing = { form: string; filedOn: string; isResults: boolean; url: string };
export type Company = {
  ticker: string;
  name: string;
  industry: string;
  exchange: string;
  fiscalYearEnd: string;
  years: CompanyPeriod[];
  quarters: CompanyPeriod[];
  earnings: Earnings;
  insiderReports: number;
  filings: Filing[];
  price: Price;
  valuation: ShareValuation;
};
export type ShareValuation = {
  isPriced: boolean;
  yearEnd: string | null;
  marketValue: number | null;
  priceToEarnings: number | null;
  priceToSales: number | null;
  cashFlowYield: number | null;
};
export type ScreenerRow = {
  ticker: string;
  yearEnd: string | null;
  revenueGrowth: number | null;
  grossMargin: number | null;
  netMargin: number | null;
  returnOnEquity: number | null;
  debtToEquity: number | null;
  valuation: ShareValuation;
  price: Price;
};
export type Screener = { isConnected: boolean; rows: ScreenerRow[] };
export type InsiderTrade = {
  filedOn: string;
  tradedOn: string;
  insider: string;
  role: string;
  kind: string;
  isBuy: boolean;
  isSell: boolean;
  shares: number;
  price: number | null;
  value: number | null;
  sharesAfter: number | null;
};
export type InsiderTotal = { count: number; value: number };
export type InsiderTrades = {
  isAvailable: boolean;
  reports: number;
  summary: { buys: InsiderTotal; sells: InsiderTotal };
  trades: InsiderTrade[];
  url: string;
};
export type Fund = { id: string; name: string; manager: string };
export type Holding = { issuer: string; cusip: string; value: number; shares: number };
export type Position = Holding & {
  weight: number;
  change: "new" | "added" | "trimmed" | "unchanged";
  sharesChange: number | null;
};
export type FundHoldings = {
  fund: Fund;
  isAvailable: boolean;
  reportedOn: string | null;
  filedOn: string | null;
  comparedWith: string | null;
  total: number;
  count: number;
  positions: Position[];
  exits: Holding[];
};
