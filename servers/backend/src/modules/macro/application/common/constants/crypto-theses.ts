import { MetricCode } from "./metric-codes";
import type { Thesis } from "../../../domain/shared/value-objects/thesis";

export const CRYPTO_THESES: readonly Thesis[] = [
  {
    title: "Fed liquidity",
    driverCodes: [MetricCode.policyRateTargetUpper],
    claim:
      "If the Fed keeps hiking into 2027, crypto stays under pressure; it is among the most rate-sensitive assets.",
    conditions: [],
    antitheses: [
      {
        trigger: "If the Fed pauses",
        outcome: "Crypto has often bottomed around the end of hiking cycles.",
        conditions: [],
      },
      {
        trigger: "If the Fed cuts",
        outcome: "Historically one of the strongest rebound setups for bitcoin.",
        conditions: [],
      },
    ],
    watch: "Fed pricing, real yields.",
    analog: "2022: hikes and bitcoin fell about 64%. 2023: rebound as hikes ended.",
  },
  {
    title: "Dollar and real yields",
    driverCodes: [MetricCode.dollarIndexDxy, MetricCode.yieldReal10y],
    claim: "If the dollar and real yields keep rising, crypto struggles to recover.",
    conditions: [],
    antitheses: [
      {
        trigger: "If both fall",
        outcome: "A tailwind for bitcoin and especially for smaller coins.",
        conditions: [],
      },
    ],
    watch: "DXY, TIPS yields.",
    analog: "2020–21: falling real yields and a weaker dollar fed a big crypto rally.",
  },
  {
    title: "Risk appetite link with stocks",
    driverCodes: [MetricCode.nasdaqComposite, MetricCode.bitcoin],
    claim:
      "If stocks keep rising and bitcoin keeps lagging, the weakness is crypto-specific (flows, leverage, regulation), and macro good news may not help.",
    conditions: [],
    antitheses: [
      {
        trigger: "If bitcoin starts tracking the Nasdaq again",
        outcome: "Macro tailwinds flow through to crypto.",
        conditions: [],
      },
      {
        trigger: "If stocks sell off with VIX over 30",
        outcome: "Crypto usually falls harder than stocks.",
        conditions: [{ code: MetricCode.equityVolatility, atLeast: 30 }],
      },
    ],
    watch: "Bitcoin vs Nasdaq, VIX.",
    analog: "2022: crypto fell about three times as much as the Nasdaq.",
  },
];
