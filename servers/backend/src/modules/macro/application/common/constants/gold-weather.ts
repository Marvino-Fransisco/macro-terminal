import type { Gauge } from "../../../domain/feature-observations/value-objects/gauge";
import { LEVEL, LONG_TREND, QUARTER_CHANGE } from "./gauge-measures";
import { MetricCode } from "./metric-codes";

const POINTS = "pts";
const PERCENT_UNIT = "%";

export const GOLD_WEATHER: Gauge = {
  bands: [
    {
      from: null,
      label: "Headwind",
      tone: "bad",
      meaning: "Real yields, the dollar and calm markets are working against gold.",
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
      meaning: "The forces on gold roughly cancel out.",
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
      meaning: "Falling real yields, a weaker dollar or fear are working for gold.",
    },
  ],
  parts: [
    {
      key: "real-yield",
      name: "10-year real yield",
      code: MetricCode.yieldReal10y,
      measure: LEVEL,
      unit: PERCENT_UNIT,
      decimals: 2,
      weight: 2,
      high: 2,
      low: 0.5,
      highVote: -1,
      reasons: {
        high: "Safe bonds pay well after inflation, and gold pays nothing",
        middle: "Real yields are moderate",
        low: "Safe bonds pay little after inflation, so holding gold costs little",
      },
    },
    {
      key: "real-yield-change",
      name: "Real yield, 3-month change",
      code: MetricCode.yieldReal10y,
      measure: QUARTER_CHANGE,
      unit: POINTS,
      decimals: 2,
      weight: 2,
      high: 0.25,
      low: -0.25,
      highVote: -1,
      reasons: {
        high: "Real yields are rising, which usually pushes gold down",
        middle: "Real yields are steady",
        low: "Real yields are falling, which usually lifts gold",
      },
    },
    {
      key: "dollar-trend",
      name: "Dollar against its 200-day average",
      code: MetricCode.dollarIndexDxy,
      measure: LONG_TREND,
      unit: PERCENT_UNIT,
      decimals: 1,
      weight: 2,
      high: 2,
      low: -2,
      highVote: -1,
      reasons: {
        high: "A rising dollar makes gold dearer for the rest of the world",
        middle: "The dollar is near its average",
        low: "A falling dollar makes gold cheaper for the rest of the world",
      },
    },
    {
      key: "inflation-expectations",
      name: "Expected inflation, 3-month change",
      code: MetricCode.breakeven10y,
      measure: QUARTER_CHANGE,
      unit: POINTS,
      decimals: 2,
      weight: 1,
      high: 0.15,
      low: -0.15,
      highVote: 1,
      reasons: {
        high: "Markets expect more inflation, which draws buyers to gold",
        middle: "Inflation expectations are steady",
        low: "Markets expect less inflation",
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
        high: "Investors are nervous and look for safe places",
        middle: "Fear is normal",
        low: "Investors are calm and need no safe place",
      },
    },
  ],
};
