import { MetricCode } from "./metric-codes";
import type { Thesis } from "../../../domain/shared/value-objects/thesis";

export const STOCKS_THESES: readonly Thesis[] = [
  {
    title: "Fed hiking path",
    driverCodes: [MetricCode.policyRateTargetUpper],
    claim:
      "If the Fed hikes to 4.75–5.00% by mid 2027, higher discount rates weigh on valuations. Expect a choppy or falling index (a 5% to 15% pullback is common), with energy, banks and value doing better than long-duration tech.",
    conditions: [{ code: MetricCode.policyRateTargetUpper, atLeast: 5 }],
    antitheses: [
      {
        trigger: "If it stops at 4.25–4.50%",
        outcome: "Relief rally; growth and tech usually lead as yields ease.",
        conditions: [],
      },
      {
        trigger: "If it reverses and cuts because jobs crack",
        outcome:
          "A short rally, then it depends on recession. Cuts into recession (2001, 2008) still saw stocks fall.",
        conditions: [],
      },
    ],
    watch: "Fed statements, core PCE, January FOMC.",
    analog:
      "2022: hikes from near zero to 4.25–4.50% and the S&P 500 fell about 19%. 2004–06: 17 gradual hikes and stocks still rose, because earnings grew.",
  },
  {
    title: "Growth and earnings",
    driverCodes: [MetricCode.gdpRealQoqAnn, MetricCode.mfgSurveyPhilly],
    claim:
      "If growth stays above 2% and ISM above 50, earnings keep beating and the market can grind higher despite hikes, led by cyclicals and small caps.",
    conditions: [
      { code: MetricCode.gdpRealQoqAnn, atLeast: 2 },
      { code: MetricCode.mfgSurveyPhilly, atLeast: 0 },
    ],
    antitheses: [
      {
        trigger: "If ISM drops under 50 and GDP under 1%",
        outcome:
          "Earnings estimates fall; defensives (health care, staples, utilities) outperform.",
        conditions: [
          { code: MetricCode.mfgSurveyPhilly, below: 0 },
          { code: MetricCode.gdpRealQoqAnn, below: 1 },
        ],
      },
      {
        trigger: "If growth stays strong but margins shrink from costs",
        outcome: "Index flat, wide gap between winners and losers.",
        conditions: [],
      },
    ],
    watch: "ISM new orders, earnings revisions, retail control sales.",
    analog: "2004–06 and 2017: strong growth carried stocks through rate hikes.",
  },
  {
    title: "Inflation path",
    driverCodes: [MetricCode.cpiHeadlineYoy, MetricCode.cpiCoreYoy],
    claim:
      "If CPI rises to 4.5% or more on another energy spike, P/E ratios compress as in 2022, and the market falls even if earnings hold.",
    conditions: [{ code: MetricCode.cpiHeadlineYoy, atLeast: 4.5 }],
    antitheses: [
      {
        trigger: "If CPI stays 3.0–3.7%",
        outcome: "Sideways market; stock picking matters more than the index.",
        conditions: [{ code: MetricCode.cpiHeadlineYoy, atLeast: 3, below: 3.75 }],
      },
      {
        trigger: "If CPI falls below 3% as base effects kick in",
        outcome: "Bull case: yields and real rates fall, valuations expand.",
        conditions: [{ code: MetricCode.cpiHeadlineYoy, below: 3 }],
      },
    ],
    watch: "Monthly CPI, oil, ISM prices paid.",
    analog: "1970s and 2022: inflation surprises cut P/E multiples sharply.",
  },
  {
    title: "10-year yield level",
    driverCodes: [MetricCode.yield10y, MetricCode.yieldReal10y],
    claim:
      "If the 10-year breaks above 5.25%, bonds compete with stocks for money; small caps and unprofitable tech get hit first.",
    conditions: [{ code: MetricCode.yield10y, atLeast: 5.25 }],
    antitheses: [
      {
        trigger: "If it falls back to 4.5%",
        outcome: "Supports valuations, especially growth and real estate.",
        conditions: [{ code: MetricCode.yield10y, below: 4.55 }],
      },
      {
        trigger: "If it holds 4.7–5.2%",
        outcome: "Neutral; earnings drive returns.",
        conditions: [{ code: MetricCode.yield10y, atLeast: 4.7, below: 5.2 }],
      },
    ],
    watch: "Treasury auctions, breakevens, Fed speakers.",
    analog: "October 2023: the 10-year near 5% coincided with a 10% stock correction.",
  },
  {
    title: "Credit and volatility",
    driverCodes: [MetricCode.creditSpreadHy, MetricCode.equityVolatility],
    claim:
      "If high-yield spreads widen past 500 bp and VIX goes over 30, it signals real risk-off, and stocks usually fall further.",
    conditions: [
      { code: MetricCode.creditSpreadHy, atLeast: 5 },
      { code: MetricCode.equityVolatility, atLeast: 30 },
    ],
    antitheses: [
      {
        trigger: "If spreads stay under 400 bp",
        outcome: "No funding stress; dips tend to get bought.",
        conditions: [{ code: MetricCode.creditSpreadHy, below: 4 }],
      },
    ],
    watch: "Weekly spread data, VIX.",
    analog: "2008, 2020 and 2022: spreads over 500 bp came with deep drawdowns.",
  },
];
