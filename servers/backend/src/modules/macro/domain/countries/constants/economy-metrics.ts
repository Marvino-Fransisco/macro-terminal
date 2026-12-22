import type { EconomyMetric } from "../value-objects/economy-metric";

const PERCENT = "%";
const POINTS = "pts";
const PERCENT_OF_GDP = "% of GDP";
const TARGET_INFLATION = 2;

const INFLATION = "inflation";
const GROWTH = "growth";
const UNEMPLOYMENT = "unemployment";

const higher = (value: number) => value;
const lower = (value: number) => -value;
const first = ([value = 0]: readonly number[]) => value;

export const ECONOMY_METRICS: readonly EconomyMetric[] = [
  {
    key: "policy-rate",
    name: "Policy rate",
    unit: PERCENT,
    decimals: 2,
    weight: 20,
    reason: "A higher central bank rate pays more to hold the currency.",
    inputs: ["rate"],
    compute: first,
    merit: higher,
  },
  {
    key: "real-rate",
    name: "Real policy rate",
    unit: PERCENT,
    decimals: 2,
    weight: 25,
    reason: "The rate after inflation is what an investor keeps.",
    inputs: [INFLATION, "rate"],
    compute: ([inflation = 0, rate = 0]) => rate - inflation,
    merit: higher,
  },
  {
    key: "rate-change",
    name: "Policy rate change, 6 months",
    unit: POINTS,
    decimals: 2,
    weight: 20,
    reason: "Currencies tend to follow the direction of rates more than their level.",
    inputs: ["rate", "earlierRate"],
    compute: ([rate = 0, earlier = 0]) => rate - earlier,
    merit: higher,
  },
  {
    key: GROWTH,
    name: "Real GDP growth, annual",
    unit: PERCENT,
    decimals: 1,
    weight: 15,
    reason: "Faster growth attracts investment.",
    inputs: [GROWTH],
    compute: first,
    merit: higher,
  },
  {
    key: INFLATION,
    name: "Inflation over a year",
    unit: PERCENT,
    decimals: 1,
    weight: 10,
    reason: "Inflation close to 2% protects the value of the currency.",
    inputs: [INFLATION],
    compute: first,
    merit: (value) => -Math.abs(value - TARGET_INFLATION),
  },
  {
    key: "current-account",
    name: "Current account",
    unit: PERCENT_OF_GDP,
    decimals: 1,
    weight: 10,
    reason: "A surplus means less need for foreign money.",
    inputs: ["currentAccount"],
    compute: first,
    merit: higher,
  },
  {
    key: "yield-10y",
    name: "10-year government yield",
    unit: PERCENT,
    decimals: 2,
    weight: 0,
    reason: "Higher long yields attract bond buyers, unless they price in risk.",
    inputs: ["yield"],
    compute: first,
    merit: higher,
  },
  {
    key: UNEMPLOYMENT,
    name: "Unemployment rate",
    unit: PERCENT,
    decimals: 1,
    weight: 0,
    reason: "A tight labor market lets a central bank keep rates high.",
    inputs: [UNEMPLOYMENT],
    compute: first,
    merit: lower,
  },
  {
    key: "government-debt",
    name: "Government debt",
    unit: PERCENT_OF_GDP,
    decimals: 0,
    weight: 0,
    reason: "Less debt leaves more room when a crisis comes.",
    inputs: ["debt"],
    compute: first,
    merit: lower,
  },
];

export const MIN_COVERED_WEIGHT = 60;
export const MIN_COMPARED_ECONOMIES = 5;
export const TIE_WEIGHT = 0.5;
export const FULL_SCORE = 100;
export const NO_EDGE = "unknown";
export const SLIGHT_GAP = 10;
export const CLEAR_GAP = 25;
export const RATE_LOOKBACK_DAYS = 182;
