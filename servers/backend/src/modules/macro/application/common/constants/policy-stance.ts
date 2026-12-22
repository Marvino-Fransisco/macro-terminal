import type { Gauge } from "../../../domain/feature-observations/value-objects/gauge";
import { HALF_YEAR_CHANGE, LEVEL } from "./gauge-measures";
import { MetricCode } from "./metric-codes";

const POINTS = "pts";

export const POLICY_STANCE: Gauge = {
  bands: [
    {
      from: null,
      label: "Dovish",
      tone: "good",
      meaning:
        "The data points to rate cuts. Lower rates usually help stocks and weaken the dollar.",
    },
    {
      from: -40,
      label: "Leaning dovish",
      tone: "good",
      meaning: "More of the data argues for lower rates than for higher ones.",
    },
    {
      from: -10,
      label: "Neutral",
      tone: "neutral",
      meaning: "The data is balanced, so the Fed can wait.",
    },
    {
      from: 10,
      label: "Leaning hawkish",
      tone: "bad",
      meaning: "More of the data argues for higher rates, or for keeping them high.",
    },
    {
      from: 40,
      label: "Hawkish",
      tone: "bad",
      meaning:
        "The data points to rate rises. Higher rates usually hurt stocks and support the dollar.",
    },
  ],
  parts: [
    {
      key: "rate-direction",
      name: "What the Fed did in 6 months",
      code: MetricCode.centralBankRate,
      measure: HALF_YEAR_CHANGE,
      unit: POINTS,
      decimals: 2,
      weight: 3,
      high: 0.1,
      low: -0.1,
      highVote: 1,
      reasons: {
        high: "The Fed raised rates",
        middle: "The Fed kept rates where they were",
        low: "The Fed cut rates",
      },
    },
    {
      key: "market-pricing",
      name: "2-year yield minus the Fed rate",
      code: MetricCode.yield2y,
      measure: { kind: "gap", from: MetricCode.centralBankRate },
      unit: POINTS,
      decimals: 2,
      weight: 2,
      high: 0.25,
      low: -0.25,
      highVote: 1,
      reasons: {
        high: "Bond markets expect higher rates",
        middle: "Bond markets expect little change",
        low: "Bond markets expect cuts",
      },
    },
    {
      key: "core-inflation",
      name: "Core PCE inflation",
      code: MetricCode.pcePriceCoreYoy,
      measure: LEVEL,
      unit: "%",
      decimals: 1,
      weight: 2,
      high: 2.75,
      low: 2.25,
      highVote: 1,
      reasons: {
        high: "Inflation is well above the 2% target",
        middle: "Inflation is a little above the 2% target",
        low: "Inflation is close to the 2% target",
      },
    },
    {
      key: "inflation-direction",
      name: "Core CPI, 3-month pace minus the yearly rate",
      code: MetricCode.cpiCoreAnn3m,
      measure: { kind: "gap", from: MetricCode.cpiCoreYoy },
      unit: POINTS,
      decimals: 1,
      weight: 1,
      high: 0.3,
      low: -0.3,
      highVote: 1,
      reasons: {
        high: "Inflation is speeding up",
        middle: "Inflation is steady",
        low: "Inflation is slowing down",
      },
    },
    {
      key: "jobs",
      name: "Unemployment rate",
      code: MetricCode.unemploymentRate,
      measure: LEVEL,
      unit: "%",
      decimals: 1,
      weight: 1,
      high: 4.5,
      low: 4,
      highVote: -1,
      reasons: {
        high: "Unemployment is high enough to argue for cuts",
        middle: "Unemployment is near normal",
        low: "Low unemployment leaves room for higher rates",
      },
    },
    {
      key: "taylor-rule",
      name: "Taylor rule minus the Fed rate",
      code: MetricCode.taylorPolicyShortfall,
      measure: LEVEL,
      unit: POINTS,
      decimals: 2,
      weight: 2,
      high: 0.5,
      low: -0.5,
      highVote: 1,
      reasons: {
        high: "A simple policy rule says rates should be higher",
        middle: "Rates are close to a simple policy rule",
        low: "A simple policy rule says rates should be lower",
      },
    },
  ],
};
