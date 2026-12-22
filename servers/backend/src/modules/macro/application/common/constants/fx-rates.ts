import { MetricCode } from "./metric-codes";

export const FX_RATES = [
  { code: MetricCode.dollarIndexDxy, name: "US dollar index", decimals: 2 },
  { code: MetricCode.fxEurUsd, name: "EUR/USD", decimals: 4 },
  { code: "FX_GBP_USD", name: "GBP/USD", decimals: 4 },
  { code: MetricCode.fxUsdJpy, name: "USD/JPY", decimals: 2 },
  { code: "FX_USD_CHF", name: "USD/CHF", decimals: 4 },
  { code: "FX_USD_CAD", name: "USD/CAD", decimals: 4 },
  { code: "FX_USD_SEK", name: "USD/SEK", decimals: 4 },
] as const;

export const FX_HISTORY_DAYS = 420;
