import { MetricCode } from "./metric-codes";
import type { Thesis } from "../../../domain/shared/value-objects/thesis";

export const FOREX_THESES: readonly Thesis[] = [
  {
    title: "Rate gaps",
    driverCodes: [MetricCode.policyRate, MetricCode.policyRateEcb, MetricCode.policyRateJapan],
    claim:
      "If the Fed hikes more than the ECB, the gap widens and EUR/USD can slide toward 1.03–1.05.",
    conditions: [],
    antitheses: [
      {
        trigger: "If the ECB keeps pace or hikes more",
        outcome: "EUR/USD back toward 1.10.",
        conditions: [],
      },
      {
        trigger: "If the Fed pauses first",
        outcome: "The dollar weakens broadly.",
        conditions: [],
      },
    ],
    watch: "ECB and Fed meeting outcomes.",
    analog: "2022: a wider gap took EUR/USD below parity.",
  },
  {
    title: "Yen and intervention risk",
    driverCodes: [MetricCode.fxUsdJpy, MetricCode.policyRateJapan],
    claim:
      "If USD/JPY breaks above 165, the risk of Japanese government intervention rises sharply.",
    conditions: [{ code: MetricCode.fxUsdJpy, atLeast: 165 }],
    antitheses: [
      {
        trigger: "If the Bank of Japan keeps hiking while the Fed slows",
        outcome: "The yen could strengthen into the 150s.",
        conditions: [],
      },
      {
        trigger: "If both keep hiking at the same pace",
        outcome: "Range near 158–163.",
        conditions: [{ code: MetricCode.fxUsdJpy, atLeast: 158, below: 163 }],
      },
    ],
    watch: "Japan Ministry of Finance comments, Bank of Japan guidance.",
    analog: "2022 and 2024: Japan intervened near 145–151 and near 160–162.",
  },
  {
    title: "US growth lead",
    driverCodes: [MetricCode.gdpRealQoqAnn],
    claim: "If US growth keeps beating Europe and Japan, money keeps flowing into dollar assets.",
    conditions: [],
    antitheses: [
      {
        trigger: "If US growth slows under 1%",
        outcome: "The dollar loses its edge; EUR and JPY gain.",
        conditions: [{ code: MetricCode.gdpRealQoqAnn, below: 1 }],
      },
    ],
    watch: "GDP and PMI gaps between regions.",
    analog: "2014–15: US growth lead drove a big dollar rally.",
  },
  {
    title: "Safe-haven demand",
    driverCodes: [MetricCode.equityVolatility],
    claim:
      "If a global shock hits (VIX over 30), the dollar and yen usually rise against most other currencies.",
    conditions: [{ code: MetricCode.equityVolatility, atLeast: 30 }],
    antitheses: [
      {
        trigger: "If markets stay calm",
        outcome: "Higher-yielding currencies tend to do better.",
        conditions: [{ code: MetricCode.equityVolatility, below: 20 }],
      },
    ],
    watch: "VIX, credit spreads.",
    analog: "March 2020: a sharp dollar spike during the panic.",
  },
];
