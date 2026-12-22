import type { Gauge } from "../../../domain/feature-observations/value-objects/gauge";
import { BOND_WEATHER } from "./bond-weather";
import { DOLLAR_WEATHER } from "./dollar-weather";
import { GOLD_WEATHER } from "./gold-weather";

export const MARKET_WEATHERS: Readonly<Record<string, Gauge>> = {
  gold: GOLD_WEATHER,
  dollar: DOLLAR_WEATHER,
  bonds: BOND_WEATHER,
};
