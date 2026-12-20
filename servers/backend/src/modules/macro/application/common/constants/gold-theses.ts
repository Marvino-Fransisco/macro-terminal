import { MetricCode } from "./metric-codes";
import type { Thesis } from "../../../domain/shared/value-objects/thesis";

export const GOLD_THESES: readonly Thesis[] = [
  {
    title: "Real yields",
    driverCodes: [MetricCode.yieldReal10y],
    claim:
      "If real yields rise above 3% as the Fed keeps hiking, gold stays under pressure, since it pays no interest.",
    conditions: [{ code: MetricCode.yieldReal10y, atLeast: 3 }],
    antitheses: [
      {
        trigger: "If real yields fall below 2.5%",
        outcome: "Gold usually recovers, often before stocks do.",
        conditions: [{ code: MetricCode.yieldReal10y, below: 2.5 }],
      },
      {
        trigger: "If real yields stay 2.5–3%",
        outcome: "Range trading.",
        conditions: [{ code: MetricCode.yieldReal10y, atLeast: 2.5, below: 3 }],
      },
    ],
    watch: "TIPS yields, Fed path.",
    analog: "2013 and 2022: rising real yields hit gold. 2019–20: falling real yields lifted it.",
  },
  {
    title: "The dollar",
    driverCodes: [MetricCode.dollarIndexDxy],
    claim: "If the dollar index climbs above 108, gold priced in dollars tends to fall.",
    conditions: [{ code: MetricCode.dollarIndexDxy, atLeast: 108 }],
    antitheses: [
      {
        trigger: "If the dollar weakens below 100",
        outcome: "Gold tends to rise.",
        conditions: [{ code: MetricCode.dollarIndexDxy, below: 100 }],
      },
    ],
    watch: "DXY, rate gaps with Europe and Japan.",
    analog: "2022: dollar near 114 and gold near its lows for the year.",
  },
  {
    title: "Stagflation hedge",
    driverCodes: [MetricCode.cpiHeadlineYoy, MetricCode.unemploymentRate],
    claim:
      "If CPI rises above 4.5% while unemployment rises above 4.5%, gold has historically outperformed stocks and bonds.",
    conditions: [
      { code: MetricCode.cpiHeadlineYoy, atLeast: 4.5 },
      { code: MetricCode.unemploymentRate, atLeast: 4.5 },
    ],
    antitheses: [
      {
        trigger: "If inflation falls with solid growth",
        outcome: "Gold lags stocks.",
        conditions: [
          { code: MetricCode.cpiHeadlineYoy, below: 3 },
          { code: MetricCode.gdpRealQoqAnn, atLeast: 2 },
        ],
      },
      {
        trigger: "If inflation rises with strong growth",
        outcome: "Mixed; real yields usually decide.",
        conditions: [
          { code: MetricCode.cpiHeadlineYoy, atLeast: 4.5 },
          { code: MetricCode.gdpRealQoqAnn, atLeast: 2 },
        ],
      },
    ],
    watch: "CPI and unemployment together.",
    analog: "1970s: gold rose many times over during stagflation.",
  },
  {
    title: "Geopolitics and safe haven",
    driverCodes: [MetricCode.cpiEnergyYoy],
    claim:
      "If geopolitical tension escalates again, safe-haven demand can lift gold even with high real yields.",
    conditions: [],
    antitheses: [
      {
        trigger: "If tensions ease",
        outcome: "The safe-haven premium fades and gold drifts with real yields.",
        conditions: [],
      },
    ],
    watch: "Oil, news flow, central bank gold buying.",
    analog: "2022 invasion of Ukraine: a quick spike, then real yields took over.",
  },
];
