import { MarketCode } from "./market-codes";
import { MetricCode } from "./metric-codes";
import { STOCKS_THESES } from "./stocks-theses";
import { BONDS_THESES } from "./bonds-theses";
import { GOLD_THESES } from "./gold-theses";
import { CRYPTO_THESES } from "./crypto-theses";
import { FOREX_THESES } from "./forex-theses";
import { OIL_THESES } from "./oil-theses";
import type { Scenario } from "../../../domain/shared/value-objects/scenario";

export const SCENARIOS: readonly Scenario[] = [
  {
    code: MarketCode.stocks,
    name: "Stocks",
    priceCodes: [MetricCode.sp500Index, MetricCode.nasdaqComposite, MetricCode.equityVolatility],
    theses: STOCKS_THESES,
  },
  {
    code: MarketCode.bonds,
    name: "Bonds",
    priceCodes: [
      MetricCode.yield2y,
      MetricCode.yield10y,
      MetricCode.yield30y,
      MetricCode.yieldReal10y,
    ],
    theses: BONDS_THESES,
  },
  {
    code: MarketCode.gold,
    name: "Gold",
    priceCodes: [MetricCode.yieldReal10y, MetricCode.dollarIndexDxy],
    theses: GOLD_THESES,
  },
  {
    code: MarketCode.crypto,
    name: "Crypto",
    priceCodes: [MetricCode.bitcoin, MetricCode.ethereum],
    theses: CRYPTO_THESES,
  },
  {
    code: MarketCode.forex,
    name: "Forex",
    priceCodes: [MetricCode.dollarIndexDxy, MetricCode.fxEurUsd, MetricCode.fxUsdJpy],
    theses: FOREX_THESES,
  },
  {
    code: MarketCode.oil,
    name: "Oil",
    priceCodes: [MetricCode.oilWti, MetricCode.oilBrent],
    theses: OIL_THESES,
  },
];
