import { BUY_CODE, OTHER_KIND, SELL_CODE, TRADE_KINDS } from "../constants/insider-codes";

export type InsiderTrade = {
  readonly filedOn: string;
  readonly tradedOn: string;
  readonly insider: string;
  readonly role: string;
  readonly code: string;
  readonly shares: number;
  readonly price: number | null;
  readonly sharesAfter: number | null;
};

export type InsiderTotal = { readonly count: number; readonly value: number };
export type InsiderSummary = { readonly buys: InsiderTotal; readonly sells: InsiderTotal };

export const tradeKind = (code: string): string => TRADE_KINDS[code] ?? OTHER_KIND;

export const tradeValue = ({ shares, price }: InsiderTrade): number | null =>
  price === null ? null : shares * price;

function total(trades: readonly InsiderTrade[], code: string): InsiderTotal {
  const matching = trades.filter((trade) => trade.code === code);

  return {
    count: matching.length,
    value: matching.reduce((sum, trade) => sum + (tradeValue(trade) ?? 0), 0),
  };
}

export const summarizeInsiders = (trades: readonly InsiderTrade[]): InsiderSummary => ({
  buys: total(trades, BUY_CODE),
  sells: total(trades, SELL_CODE),
});
