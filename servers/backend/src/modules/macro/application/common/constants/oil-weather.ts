import type { Gauge } from "../../../domain/feature-observations/value-objects/gauge";
import { LEVEL, LONG_TREND, YEAR_MONTHLY_TREND } from "./gauge-measures";
import { MetricCode } from "./metric-codes";

const PERCENT_UNIT = "%";

export const OIL_WEATHER: Gauge = {
  bands: [
    {
      from: null,
      label: "Headwind",
      tone: "bad",
      meaning: "Weak demand, a strong dollar or a falling price are working against oil.",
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
      meaning: "The forces on oil roughly cancel out.",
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
      meaning: "Strong demand, a weak dollar or a rising price are working for oil.",
    },
  ],
  parts: [
    {
      key: "trend",
      name: "Oil price against its 200-day average",
      code: MetricCode.oilWti,
      measure: LONG_TREND,
      unit: PERCENT_UNIT,
      decimals: 1,
      weight: 2,
      high: 5,
      low: -5,
      highVote: 1,
      reasons: {
        high: "Oil is in an uptrend",
        middle: "Oil is near its average",
        low: "Oil is in a downtrend",
      },
    },
    {
      key: "factories",
      name: "Factory output, change over a year",
      code: MetricCode.industrialProductionYoy,
      measure: LEVEL,
      unit: PERCENT_UNIT,
      decimals: 1,
      weight: 2,
      high: 2,
      low: 0,
      highVote: 1,
      reasons: {
        high: "Factories are busy and burn more fuel",
        middle: "Factory output is growing slowly",
        low: "Factory output is shrinking, so fuel demand is weak",
      },
    },
    {
      key: "copper",
      name: "Copper price against its 12-month average",
      code: MetricCode.copper,
      measure: YEAR_MONTHLY_TREND,
      unit: PERCENT_UNIT,
      decimals: 1,
      weight: 1,
      high: 5,
      low: -5,
      highVote: 1,
      reasons: {
        high: "Rising copper points to strong world demand for materials",
        middle: "Copper is near its average",
        low: "Falling copper points to weak world demand for materials",
      },
    },
    {
      key: "dollar-trend",
      name: "Dollar against its 200-day average",
      code: MetricCode.dollarIndexDxy,
      measure: LONG_TREND,
      unit: PERCENT_UNIT,
      decimals: 1,
      weight: 1,
      high: 2,
      low: -2,
      highVote: -1,
      reasons: {
        high: "A rising dollar makes oil dearer for the rest of the world",
        middle: "The dollar is near its average",
        low: "A falling dollar makes oil cheaper for the rest of the world",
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
      highVote: -1,
      reasons: {
        high: "Nervous investors sell things tied to growth, oil included",
        middle: "Fear is normal",
        low: "Calm investors are willing to hold oil",
      },
    },
  ],
};
