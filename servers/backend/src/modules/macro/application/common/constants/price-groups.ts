import { MetricCode } from "./metric-codes";

export type PricedItem = {
  readonly code: string;
  readonly name: string;
  readonly decimals: number;
};

export const PRICE_GROUPS: Readonly<Record<string, readonly PricedItem[]>> = {
  fx: [
    { code: MetricCode.dollarIndexDxy, name: "US dollar index", decimals: 2 },
    { code: MetricCode.fxEurUsd, name: "EUR/USD", decimals: 4 },
    { code: "FX_GBP_USD", name: "GBP/USD", decimals: 4 },
    { code: MetricCode.fxUsdJpy, name: "USD/JPY", decimals: 2 },
    { code: "FX_USD_CHF", name: "USD/CHF", decimals: 4 },
    { code: "FX_USD_CAD", name: "USD/CAD", decimals: 4 },
    { code: "FX_USD_SEK", name: "USD/SEK", decimals: 4 },
  ],
  energy: [
    { code: MetricCode.oilWti, name: "Oil, US (WTI)", decimals: 2 },
    { code: MetricCode.oilBrent, name: "Oil, world (Brent)", decimals: 2 },
    { code: MetricCode.naturalGas, name: "Natural gas, US", decimals: 2 },
  ],
  crypto: [
    { code: MetricCode.bitcoin, name: "Bitcoin", decimals: 0 },
    { code: MetricCode.ethereum, name: "Ethereum", decimals: 0 },
  ],
};

export const PRICE_HISTORY_DAYS = 420;
