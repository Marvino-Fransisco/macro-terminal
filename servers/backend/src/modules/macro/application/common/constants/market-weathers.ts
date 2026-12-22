import type { Gauge } from "../../../domain/feature-observations/value-objects/gauge";
import { BOND_WEATHER } from "./bond-weather";
import { CRYPTO_WEATHER } from "./crypto-weather";
import { DOLLAR_WEATHER } from "./dollar-weather";
import { GOLD_WEATHER } from "./gold-weather";
import { OIL_WEATHER } from "./oil-weather";

export const MARKET_WEATHERS: Readonly<Record<string, Gauge>> = {
  gold: GOLD_WEATHER,
  dollar: DOLLAR_WEATHER,
  bonds: BOND_WEATHER,
  oil: OIL_WEATHER,
  crypto: CRYPTO_WEATHER,
};
