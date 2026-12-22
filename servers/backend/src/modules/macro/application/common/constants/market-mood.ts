import type { Gauge } from "../../../domain/feature-observations/value-objects/gauge";
import { LEVEL, LONG_TREND, QUARTER_CHANGE, YEAR_DRAWDOWN } from "./gauge-measures";
import { MetricCode } from "./metric-codes";

const INDEX = "index";
const POINTS = "pts";

export const BREADTH_MONTHS = 3;

export const MARKET_MOOD: Gauge = {
  bands: [
    {
      from: null,
      label: "Extreme fear",
      tone: "bad",
      meaning:
        "Investors are scared. Markets often bounce after this, but falling prices can also go on.",
    },
    {
      from: -40,
      label: "Fear",
      tone: "bad",
      meaning: "Investors are nervous and pay up for protection.",
    },
    {
      from: -10,
      label: "Neutral",
      tone: "neutral",
      meaning: "Neither fear nor greed stands out.",
    },
    {
      from: 10,
      label: "Greed",
      tone: "good",
      meaning: "Investors are relaxed and prices are rising.",
    },
    {
      from: 40,
      label: "Extreme greed",
      tone: "bad",
      meaning: "Investors are very relaxed. That is when bad news hurts the most.",
    },
  ],
  parts: [
    {
      key: "vix",
      name: "VIX volatility",
      code: MetricCode.equityVolatility,
      measure: LEVEL,
      unit: INDEX,
      decimals: 1,
      weight: 2,
      high: 25,
      low: 15,
      highVote: -1,
      reasons: {
        high: "Options traders expect big swings",
        middle: "Expected swings are normal",
        low: "Options traders expect calm",
      },
    },
    {
      key: "term",
      name: "3-month VIX minus the VIX",
      code: MetricCode.equityVolatility3m,
      measure: { kind: "gap", from: MetricCode.equityVolatility },
      unit: POINTS,
      decimals: 1,
      weight: 1.5,
      high: 2,
      low: 0,
      highVote: 1,
      reasons: {
        high: "The next weeks look calmer than the next months, which is normal",
        middle: "Near and later worries are about equal",
        low: "Traders fear the next weeks more than the next months",
      },
    },
    {
      key: "drawdown",
      name: "S&P 500 below its high of the year",
      code: MetricCode.sp500Index,
      measure: YEAR_DRAWDOWN,
      unit: "%",
      decimals: 1,
      weight: 2,
      high: -3,
      low: -10,
      highVote: 1,
      reasons: {
        high: "The S&P 500 is close to its high",
        middle: "The S&P 500 is in a pullback",
        low: "The S&P 500 is in a correction or worse",
      },
    },
    {
      key: "trend",
      name: "S&P 500 against its 200-day average",
      code: MetricCode.sp500Index,
      measure: LONG_TREND,
      unit: "%",
      decimals: 1,
      weight: 1,
      high: 5,
      low: -3,
      highVote: 1,
      reasons: {
        high: "Prices are well above their 200-day average",
        middle: "Prices are near their 200-day average",
        low: "Prices are below their 200-day average",
      },
    },
    {
      key: "credit",
      name: "High-yield spread, change in 3 months",
      code: MetricCode.creditSpreadHy,
      measure: QUARTER_CHANGE,
      unit: POINTS,
      decimals: 2,
      weight: 1.5,
      high: 0.5,
      low: -0.25,
      highVote: -1,
      reasons: {
        high: "Lenders are getting nervous",
        middle: "Lenders are steady",
        low: "Lenders are relaxing",
      },
    },
    {
      key: "stress",
      name: "Financial stress (St. Louis Fed)",
      code: MetricCode.financialStress,
      measure: LEVEL,
      unit: INDEX,
      decimals: 2,
      weight: 1,
      high: 1,
      low: -0.5,
      highVote: -1,
      reasons: {
        high: "Financial stress is above normal",
        middle: "Financial stress is normal",
        low: "Financial stress is below normal",
      },
    },
  ],
};
