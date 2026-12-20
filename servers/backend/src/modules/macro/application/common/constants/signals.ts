import { MetricCode } from "./metric-codes";
import type { Tone } from "../../../domain/shared/enumerations/tone";
import type { Signal } from "../../../domain/shared/value-objects/signal";

const NEUTRAL: Tone = "neutral";

export const SIGNALS: readonly Signal[] = [
  {
    code: MetricCode.inflationHeadlineGap,
    bandCode: MetricCode.inflationHeadlineGap,
    compareCode: null,
    name: "Headline minus core CPI",
    formula: "CPI y/y - core CPI y/y",
    bands: [
      {
        from: null,
        label: "Energy pulling down",
        tone: "good",
        meaning: "Falling food and energy prices hold headline inflation below the core rate.",
      },
      {
        from: -0.3,
        label: "Broad based",
        tone: NEUTRAL,
        meaning: "Headline and core are close, so inflation is broad rather than an energy story.",
      },
      {
        from: 0.5,
        label: "Energy or food driven",
        tone: "bad",
        meaning:
          "Food and energy push headline inflation up. Such shocks often fade once prices stop rising, but they can feed into wages and expectations.",
      },
    ],
  },
  {
    code: MetricCode.realPolicyRate,
    bandCode: MetricCode.realPolicyRate,
    compareCode: null,
    name: "Real policy rate",
    formula: "Fed funds rate - core PCE y/y",
    bands: [
      {
        from: null,
        label: "Still loose",
        tone: "good",
        meaning:
          "Below the neutral real rate of about 1.4% (3.4% neutral minus 2% inflation), so policy is not squeezing demand much.",
      },
      {
        from: 1.4,
        label: "Restrictive",
        tone: "bad",
        meaning: "Above the neutral real rate of about 1.4%, so policy is slowing demand.",
      },
    ],
  },
  {
    code: MetricCode.taylorUnemploymentRate,
    bandCode: MetricCode.taylorPolicyShortfall,
    compareCode: MetricCode.policyRate,
    name: "Taylor rule rate",
    formula: "1.4 + core PCE + 0.5 x (core PCE - 2) + 0.5 x 2 x (4.2 - unemployment)",
    bands: [
      {
        from: null,
        label: "Policy above the rule",
        tone: "good",
        meaning: "The Fed holds rates well above the rule, which usually comes before cuts.",
      },
      {
        from: -0.75,
        label: "Close to the rule",
        tone: NEUTRAL,
        meaning: "The policy rate is about where the rule puts it.",
      },
      {
        from: 0.75,
        label: "Policy below the rule",
        tone: "bad",
        meaning:
          "A big gap usually means the Fed keeps hiking or markets price it. The rule ignores that energy shocks often pass.",
      },
    ],
  },
  {
    code: MetricCode.spread10y2y,
    bandCode: MetricCode.spread10y2y,
    compareCode: null,
    name: "Yield curve, 10y - 2y",
    formula: "10-year yield - 2-year yield",
    bands: [
      {
        from: null,
        label: "Inverted",
        tone: "bad",
        meaning:
          "An inverted curve has come before most US recessions, usually 6 to 24 months ahead, though 2022 to 2024 inverted with no recession.",
      },
      {
        from: 0,
        label: "Flat",
        tone: NEUTRAL,
        meaning:
          "Just positive: markets expect short rates to stay high. Watch whether it steepens from falling short rates or rising long rates.",
      },
      {
        from: 0.5,
        label: "Normal slope",
        tone: "good",
        meaning:
          "A healthy upward slope. If it steepens fast because short rates fall, the economy has often been slowing already.",
      },
    ],
  },
  {
    code: MetricCode.sahmRule,
    bandCode: MetricCode.sahmRule,
    compareCode: null,
    name: "Sahm rule",
    formula: "3-month average unemployment - lowest 3-month average of the prior 12 months",
    bands: [
      {
        from: null,
        label: "No signal",
        tone: "good",
        meaning: "Unemployment is not rising from its recent low.",
      },
      {
        from: 0.3,
        label: "Warning zone",
        tone: "bad",
        meaning: "Unemployment is rising toward the 0.5 trigger.",
      },
      {
        from: 0.5,
        label: "Recession signal",
        tone: "bad",
        meaning: "At 0.5 or more, the rule has historically marked the start of a recession.",
      },
    ],
  },
  {
    code: MetricCode.realWageGrowth,
    bandCode: MetricCode.realWageGrowth,
    compareCode: null,
    name: "Real wage growth",
    formula: "Average hourly earnings y/y - CPI y/y",
    bands: [
      {
        from: null,
        label: "Real pay falling",
        tone: "bad",
        meaning: "Prices rise faster than pay, which usually squeezes spending later.",
      },
      {
        from: 0,
        label: "Real pay rising",
        tone: "good",
        meaning: "Pay is beating prices, which supports consumer spending.",
      },
    ],
  },
  {
    code: MetricCode.inflationMarketGap,
    bandCode: MetricCode.inflationMarketGap,
    compareCode: null,
    name: "Market inflation view vs today",
    formula: "10-year breakeven - CPI y/y",
    bands: [
      {
        from: null,
        label: "Markets expect a fall",
        tone: "good",
        meaning:
          "Bond markets price lower inflation than today, so they treat the current rate as temporary. If that view breaks, long yields can jump.",
      },
      {
        from: -0.5,
        label: "In line",
        tone: NEUTRAL,
        meaning: "Market expectations are close to current inflation.",
      },
    ],
  },
  {
    code: MetricCode.payrollsChange3mAvg,
    bandCode: MetricCode.payrollsChange3mAvg,
    compareCode: null,
    name: "Payrolls, 3-month average",
    formula: "Average of the last three monthly payroll changes",
    bands: [
      {
        from: null,
        label: "Hiring has slowed",
        tone: "bad",
        meaning:
          "Under about 50 thousand a month is usually too little to keep unemployment steady, unless the labor force shrinks.",
      },
      {
        from: 50,
        label: "Steady hiring",
        tone: "good",
        meaning: "Enough to keep unemployment steady.",
      },
    ],
  },
  {
    code: MetricCode.mfgSurveyPhilly,
    bandCode: MetricCode.mfgSurveyPhilly,
    compareCode: null,
    name: "Growth momentum (factories)",
    formula:
      "Philadelphia Fed factory index against 0. It stands in for the ISM PMI, which has no free data feed",
    bands: [
      {
        from: null,
        label: "Contracting",
        tone: "bad",
        meaning: "More factories report falling than rising activity.",
      },
      {
        from: 0,
        label: "Expanding",
        tone: "good",
        meaning: "More factories report rising than falling activity.",
      },
    ],
  },
  {
    code: MetricCode.creditSpreadHy,
    bandCode: MetricCode.creditSpreadHy,
    compareCode: null,
    name: "Credit stress",
    formula: "High-yield bond spread over Treasuries",
    bands: [
      {
        from: null,
        label: "Calm",
        tone: "good",
        meaning: "Under about 4 points (400 bp), lenders are relaxed.",
      },
      {
        from: 4,
        label: "Watchful",
        tone: NEUTRAL,
        meaning: "Spreads are widening. Above 6 points has historically meant real stress.",
      },
      {
        from: 6,
        label: "Stress",
        tone: "bad",
        meaning: "Spreads this wide have come with recessions and bear markets.",
      },
    ],
  },
  {
    code: MetricCode.miseryIndex,
    bandCode: MetricCode.miseryIndex,
    compareCode: null,
    name: "Misery index",
    formula: "CPI y/y + unemployment rate",
    bands: [
      {
        from: null,
        label: "Moderate",
        tone: NEUTRAL,
        meaning: "A rough gauge of how households feel.",
      },
      {
        from: 8,
        label: "High",
        tone: "bad",
        meaning: "Higher readings tend to come with weak consumer sentiment.",
      },
    ],
  },
  {
    code: MetricCode.growthInflationRegime,
    bandCode: MetricCode.growthInflationRegime,
    compareCode: null,
    name: "Regime",
    formula: "Growth: real GDP against a 2% trend. Inflation: core PCE against 2.5%",
    bands: [
      {
        from: null,
        label: "Overheating",
        tone: "bad",
        meaning:
          "Growth above trend and inflation above target. Commodities and value stocks have tended to beat long bonds.",
      },
      {
        from: 2,
        label: "Goldilocks",
        tone: "good",
        meaning: "Growth above trend and inflation near target. Stocks have tended to do well.",
      },
      {
        from: 3,
        label: "Stagflation",
        tone: "bad",
        meaning:
          "Growth below trend and inflation above target. Gold and cash have tended to hold up best.",
      },
      {
        from: 4,
        label: "Slowdown",
        tone: NEUTRAL,
        meaning: "Growth below trend and inflation near target. Long bonds have tended to do well.",
      },
    ],
  },
];
