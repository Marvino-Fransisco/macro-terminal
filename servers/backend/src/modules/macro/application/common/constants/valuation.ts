import type { Gauge } from "../../../domain/feature-observations/value-objects/gauge";
import { LEVEL } from "./gauge-measures";
import { MetricCode } from "./metric-codes";

const PERCENT_UNIT = "%";

export const VALUATION: Gauge = {
  bands: [
    {
      from: null,
      label: "Expensive",
      tone: "bad",
      meaning:
        "Prices already assume a lot of good news. From levels like this, returns over the next years have usually been lower.",
    },
    {
      from: -40,
      label: "Somewhat expensive",
      tone: "bad",
      meaning: "More measures say stocks are dear than say they are cheap.",
    },
    {
      from: -10,
      label: "Fair",
      tone: "neutral",
      meaning: "Prices are about in line with profits and interest rates.",
    },
    {
      from: 10,
      label: "Somewhat cheap",
      tone: "good",
      meaning: "More measures say stocks are cheap than say they are dear.",
    },
    {
      from: 40,
      label: "Cheap",
      tone: "good",
      meaning:
        "Prices assume little good news. From levels like this, returns over the next years have usually been higher.",
    },
  ],
  parts: [
    {
      key: "value-to-gdp",
      name: "Share values against GDP",
      code: MetricCode.equityValueToGdp,
      measure: LEVEL,
      unit: PERCENT_UNIT,
      decimals: 0,
      weight: 2,
      high: 200,
      low: 120,
      highVote: -1,
      reasons: {
        high: "Shares are worth far more than a year of output",
        middle: "Shares are worth somewhat more than a year of output",
        low: "Shares are worth about a year of output or less",
      },
    },
    {
      key: "profit-yield",
      name: "Profits per dollar of share value",
      code: MetricCode.profitYield,
      measure: LEVEL,
      unit: PERCENT_UNIT,
      decimals: 1,
      weight: 2,
      high: 6,
      low: 4,
      highVote: 1,
      reasons: {
        high: "Companies earn a lot for each dollar of share value",
        middle: "Companies earn a normal amount for each dollar of share value",
        low: "Companies earn little for each dollar of share value",
      },
    },
    {
      key: "premium",
      name: "Profit yield minus the 10-year Treasury yield",
      code: MetricCode.profitYield,
      measure: { kind: "gap", from: MetricCode.yield10y },
      unit: "pts",
      decimals: 2,
      weight: 2,
      high: 2,
      low: 0,
      highVote: 1,
      reasons: {
        high: "Stocks earn clearly more than Treasuries pay",
        middle: "Stocks earn a little more than Treasuries pay",
        low: "Treasuries pay more than stocks earn",
      },
    },
    {
      key: "real-yield",
      name: "10-year real yield",
      code: MetricCode.yieldReal10y,
      measure: LEVEL,
      unit: PERCENT_UNIT,
      decimals: 2,
      weight: 1,
      high: 2,
      low: 0.5,
      highVote: -1,
      reasons: {
        high: "High real yields make future profits worth less today",
        middle: "Real yields are moderate",
        low: "Low real yields support high prices",
      },
    },
  ],
};
