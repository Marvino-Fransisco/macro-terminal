import { MarketCode } from "./market-codes";
import { MetricCode } from "./metric-codes";
import type { TiltRule } from "../../../domain/shared/value-objects/tilt";

export const TILT_RULES: readonly TiltRule[] = [
  {
    conditions: [{ code: MetricCode.gdpRealQoqAnn, atLeast: 2.5 }],
    effects: [
      { market: MarketCode.stocks, weight: 1, reason: "Above-trend growth supports earnings" },
      { market: MarketCode.oil, weight: 1, reason: "Strong growth lifts demand for oil" },
      { market: MarketCode.forex, weight: 0.5, reason: "Strong US growth attracts money" },
    ],
  },
  {
    conditions: [{ code: MetricCode.gdpRealQoqAnn, below: 1 }],
    effects: [
      { market: MarketCode.stocks, weight: -1, reason: "Weak growth cuts earnings" },
      { market: MarketCode.bonds, weight: 1, reason: "Weak growth is good for bonds" },
      { market: MarketCode.oil, weight: -1, reason: "Weak growth cuts oil demand" },
      { market: MarketCode.crypto, weight: -0.5, reason: "Risk appetite fades in slowdowns" },
    ],
  },
  {
    conditions: [{ code: MetricCode.pcePriceCoreYoy, atLeast: 3 }],
    effects: [
      { market: MarketCode.bonds, weight: -1, reason: "Sticky core inflation keeps yields up" },
      { market: MarketCode.stocks, weight: -0.5, reason: "Sticky inflation compresses valuations" },
      { market: MarketCode.gold, weight: 0.5, reason: "Inflation hedge demand" },
    ],
  },
  {
    conditions: [{ code: MetricCode.pcePriceCoreYoy, below: 2.5 }],
    effects: [
      { market: MarketCode.bonds, weight: 1, reason: "Inflation near target lets yields fall" },
      { market: MarketCode.stocks, weight: 0.5, reason: "Low inflation supports valuations" },
      { market: MarketCode.crypto, weight: 0.5, reason: "Room for easier policy" },
    ],
  },
  {
    conditions: [{ code: MetricCode.cpiHeadlineYoy, atLeast: 4.5 }],
    effects: [
      { market: MarketCode.stocks, weight: -1, reason: "Inflation shock, as in 2022" },
      { market: MarketCode.bonds, weight: -1, reason: "Inflation shock hurts bonds" },
      { market: MarketCode.gold, weight: 1, reason: "High inflation lifts gold" },
      {
        market: MarketCode.crypto,
        weight: -0.5,
        reason: "In 2022 crypto fell with an inflation shock",
      },
    ],
  },
  {
    conditions: [{ code: MetricCode.taylorPolicyShortfall, atLeast: 1 }],
    effects: [
      {
        market: MarketCode.forex,
        weight: 1,
        reason: "Policy is far below the Taylor rule: more hikes likely",
      },
      { market: MarketCode.crypto, weight: -1, reason: "More hikes drain liquidity" },
      { market: MarketCode.gold, weight: -0.5, reason: "More hikes lift real yields" },
      { market: MarketCode.stocks, weight: -0.5, reason: "More hikes raise discount rates" },
      { market: MarketCode.bonds, weight: -0.5, reason: "Front-end yields rise with hikes" },
    ],
  },
  {
    conditions: [{ code: MetricCode.taylorPolicyShortfall, below: -1 }],
    effects: [
      {
        market: MarketCode.bonds,
        weight: 1,
        reason: "Policy is far above the Taylor rule: cuts likely",
      },
      { market: MarketCode.crypto, weight: 1, reason: "Cuts tend to help crypto" },
      { market: MarketCode.gold, weight: 0.5, reason: "Cuts lower real yields" },
      { market: MarketCode.forex, weight: -1, reason: "Cuts narrow rate gaps" },
    ],
  },
  {
    conditions: [{ code: MetricCode.realPolicyRate, atLeast: 1.5 }],
    effects: [
      { market: MarketCode.gold, weight: -1, reason: "The real policy rate is restrictive" },
      { market: MarketCode.crypto, weight: -1, reason: "Tight real rates hurt speculative assets" },
      { market: MarketCode.stocks, weight: -0.5, reason: "Tight real rates weigh on stocks" },
    ],
  },
  {
    conditions: [{ code: MetricCode.realPolicyRate, below: 0 }],
    effects: [
      { market: MarketCode.gold, weight: 1, reason: "Negative real rates favor gold" },
      { market: MarketCode.crypto, weight: 1, reason: "Negative real rates fuel risk-taking" },
      { market: MarketCode.forex, weight: -0.5, reason: "Negative real rates weaken the dollar" },
    ],
  },
  {
    conditions: [{ code: MetricCode.yield10y, atLeast: 5.25 }],
    effects: [
      {
        market: MarketCode.stocks,
        weight: -1,
        reason: "A 10-year above 5.25% competes with stocks",
      },
      {
        market: MarketCode.bonds,
        weight: 0.5,
        reason: "High starting yields cushion future returns",
      },
    ],
  },
  {
    conditions: [{ code: MetricCode.yield10y, below: 4.25 }],
    effects: [
      { market: MarketCode.stocks, weight: 0.5, reason: "Lower long yields support valuations" },
    ],
  },
  {
    conditions: [{ code: MetricCode.sahmRule, atLeast: 0.5 }],
    effects: [
      {
        market: MarketCode.stocks,
        weight: -1,
        reason: "Unemployment is up sharply: recession risk",
      },
      {
        market: MarketCode.bonds,
        weight: 1,
        reason: "Recession risk brings cuts and a bond rally",
      },
      { market: MarketCode.forex, weight: -0.5, reason: "Cuts expected" },
      { market: MarketCode.oil, weight: -1, reason: "Recession cuts demand" },
      { market: MarketCode.crypto, weight: -1, reason: "Risk-off" },
      { market: MarketCode.gold, weight: 0.5, reason: "Safe-haven demand" },
    ],
  },
  {
    conditions: [{ code: MetricCode.oilBrent, atLeast: 95 }],
    effects: [
      {
        market: MarketCode.stocks,
        weight: -0.5,
        reason: "Oil above $95 squeezes margins and consumers",
      },
      { market: MarketCode.bonds, weight: -0.5, reason: "Oil pushes inflation up" },
      { market: MarketCode.gold, weight: 0.5, reason: "Energy shocks lift inflation hedges" },
      { market: MarketCode.oil, weight: 1, reason: "Supply shock momentum" },
    ],
  },
  {
    conditions: [{ code: MetricCode.oilBrent, below: 65 }],
    effects: [
      { market: MarketCode.stocks, weight: 0.5, reason: "Cheap oil helps consumers" },
      { market: MarketCode.bonds, weight: 0.5, reason: "Cheap oil lowers inflation" },
      { market: MarketCode.oil, weight: -1, reason: "Low price trend" },
    ],
  },
  {
    conditions: [{ code: MetricCode.dollarIndexDxy, atLeast: 106 }],
    effects: [
      { market: MarketCode.gold, weight: -0.5, reason: "A strong dollar weighs on gold" },
      {
        market: MarketCode.crypto,
        weight: -0.5,
        reason: "A strong dollar tightens global liquidity",
      },
      { market: MarketCode.forex, weight: 0.5, reason: "Dollar momentum" },
      { market: MarketCode.oil, weight: -0.5, reason: "A strong dollar caps oil" },
    ],
  },
  {
    conditions: [{ code: MetricCode.dollarIndexDxy, below: 100 }],
    effects: [
      { market: MarketCode.gold, weight: 0.5, reason: "A weak dollar helps gold" },
      { market: MarketCode.crypto, weight: 0.5, reason: "A weak dollar loosens liquidity" },
      { market: MarketCode.oil, weight: 0.5, reason: "A weak dollar helps oil" },
    ],
  },
  {
    conditions: [
      { code: MetricCode.cpiHeadlineYoy, atLeast: 4 },
      { code: MetricCode.sahmRule, atLeast: 0.5 },
    ],
    effects: [
      { market: MarketCode.gold, weight: 1, reason: "Stagflation: gold's best historical regime" },
      { market: MarketCode.stocks, weight: -1, reason: "Stagflation hurts stocks" },
    ],
  },
];
