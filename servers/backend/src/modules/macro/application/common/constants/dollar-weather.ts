import type { Gauge } from "../../../domain/feature-observations/value-objects/gauge";
import { LEVEL, LONG_TREND, QUARTER_CHANGE } from "./gauge-measures";
import { MetricCode } from "./metric-codes";

const POINTS = "pts";
const PERCENT_UNIT = "%";

export const DOLLAR_WEATHER: Gauge = {
  bands: [
    {
      from: null,
      label: "Headwind",
      tone: "bad",
      meaning: "Falling US rates and calm markets are working against the dollar.",
    },
    {
      from: -40,
      label: "Slight headwind",
      tone: "bad",
      meaning: "More things weigh on it than help it.",
    },
    {
      from: -10,
      label: "Neutral",
      tone: "neutral",
      meaning: "The forces on the dollar roughly cancel out.",
    },
    {
      from: 10,
      label: "Slight tailwind",
      tone: "good",
      meaning: "More things help it than weigh on it.",
    },
    {
      from: 40,
      label: "Tailwind",
      tone: "good",
      meaning: "Rising US rates or fear are working for the dollar.",
    },
  ],
  parts: [
    {
      key: "short-yield-change",
      name: "2-year Treasury yield, 3-month change",
      code: MetricCode.yield2y,
      measure: QUARTER_CHANGE,
      unit: POINTS,
      decimals: 2,
      weight: 2,
      high: 0.25,
      low: -0.25,
      highVote: 1,
      reasons: {
        high: "Markets expect higher US rates, which draws money into dollars",
        middle: "Rate expectations are steady",
        low: "Markets expect lower US rates, which makes dollars less attractive",
      },
    },
    {
      key: "rate-gap",
      name: "Fed rate minus ECB rate",
      code: MetricCode.policyRate,
      measure: { kind: "gap", from: MetricCode.policyRateEcb },
      unit: POINTS,
      decimals: 2,
      weight: 1,
      high: 1.5,
      low: 0.5,
      highVote: 1,
      reasons: {
        high: "Dollars pay clearly more than euros",
        middle: "Dollars pay somewhat more than euros",
        low: "Dollars pay little more than euros, or less",
      },
    },
    {
      key: "real-yield",
      name: "10-year real yield",
      code: MetricCode.yieldReal10y,
      measure: LEVEL,
      unit: PERCENT_UNIT,
      decimals: 2,
      weight: 1,
      high: 2,
      low: 0.5,
      highVote: 1,
      reasons: {
        high: "US bonds pay well after inflation",
        middle: "Real yields are moderate",
        low: "US bonds pay little after inflation",
      },
    },
    {
      key: "fear",
      name: "Stock market fear (VIX)",
      code: MetricCode.equityVolatility,
      measure: LEVEL,
      unit: "",
      decimals: 1,
      weight: 1,
      high: 25,
      low: 15,
      highVote: 1,
      reasons: {
        high: "Nervous investors move into dollars",
        middle: "Fear is normal",
        low: "Calm investors move out of dollars into riskier currencies",
      },
    },
    {
      key: "trend",
      name: "Dollar against its 200-day average",
      code: MetricCode.dollarIndexDxy,
      measure: LONG_TREND,
      unit: PERCENT_UNIT,
      decimals: 1,
      weight: 2,
      high: 2,
      low: -2,
      highVote: 1,
      reasons: {
        high: "The dollar is in an uptrend",
        middle: "The dollar is near its average",
        low: "The dollar is in a downtrend",
      },
    },
  ],
};
