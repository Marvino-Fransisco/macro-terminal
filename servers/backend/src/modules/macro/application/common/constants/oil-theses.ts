import { MetricCode } from "./metric-codes";
import type { Thesis } from "../../../domain/shared/value-objects/thesis";

export const OIL_THESES: readonly Thesis[] = [
  {
    title: "Supply shock",
    driverCodes: [MetricCode.cpiEnergyYoy, MetricCode.oilBrent],
    claim:
      "If tensions escalate and Brent goes over $95, inflation rises again, which hurts bonds and stocks and helps energy shares.",
    conditions: [{ code: MetricCode.oilBrent, atLeast: 95 }],
    antitheses: [
      {
        trigger: "If tensions ease",
        outcome: "Brent toward $70, which helps lower inflation.",
        conditions: [],
      },
    ],
    watch: "Shipping and supply news, inventories.",
    analog: "2008: oil at $147 came just before the recession.",
  },
  {
    title: "Demand and growth",
    driverCodes: [MetricCode.gdpRealQoqAnn, MetricCode.mfgSurveyPhilly],
    claim: "If US growth stays above 2%, demand holds oil in a $75–90 range.",
    conditions: [{ code: MetricCode.gdpRealQoqAnn, atLeast: 2 }],
    antitheses: [
      {
        trigger: "If growth falls under 1%",
        outcome: "Demand drops and oil can fall under $70.",
        conditions: [{ code: MetricCode.gdpRealQoqAnn, below: 1 }],
      },
    ],
    watch: "ISM, gasoline demand, China data.",
    analog: "2015–16 and 2020: weak demand sank prices.",
  },
  {
    title: "Dollar effect",
    driverCodes: [MetricCode.dollarIndexDxy],
    claim: "If the dollar keeps rising, oil gets more expensive abroad, which caps prices.",
    conditions: [],
    antitheses: [
      { trigger: "If the dollar falls", outcome: "A tailwind for oil prices.", conditions: [] },
    ],
    watch: "DXY.",
    analog: "2014: dollar rally and oil collapse happened together.",
  },
];
