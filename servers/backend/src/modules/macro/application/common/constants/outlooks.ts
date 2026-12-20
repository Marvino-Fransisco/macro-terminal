import { MetricCode } from "./metric-codes";
import type { Outlook } from "../../../domain/shared/value-objects/outlook";

export const OUTLOOKS_REVIEWED_ON = "2026-12-19";
export const OUTLOOKS: readonly Outlook[] = [
  {
    code: MetricCode.cpiHeadlineYoy,
    name: "Headline CPI",
    lean: "down",
    reason:
      "November fell 0.1% on the month as gasoline eased. The big jumps of March to May 2026 (CPI went from 2.4% to 4.2% in three months) drop out of the 12-month math in spring 2027, a base effect that pulls the yearly rate down if no new shock hits.",
    branches: [
      {
        kind: "base",
        outcome: "3.2% to 3.8% through February, then lower in spring",
        atLeast: 3.2,
        below: 3.8,
      },
      { kind: "up", outcome: "Above 4.2% if Brent climbs back over $95", atLeast: 4.2 },
      { kind: "down", outcome: "Below 3.0% if oil settles under $70", below: 3 },
    ],
  },
  {
    code: MetricCode.pcePriceCoreYoy,
    name: "Core inflation",
    lean: "flat",
    reason:
      "Core moves slowly. Shelter is 3.7% and cooling, but ISM prices paid at 70.2 show energy costs still passing into goods. The Fed projects core PCE at 3.3% for 2026 and 2.7% for 2027.",
    branches: [
      { kind: "base", outcome: "Core PCE 3.0% to 3.4% for a few months", atLeast: 3, below: 3.4 },
      {
        kind: "up",
        outcome: "Above 3.5% if wages pick up or energy costs pass through",
        atLeast: 3.5,
      },
      { kind: "down", outcome: "Under 3.0% if goods prices fall back with oil", below: 3 },
    ],
  },
  {
    code: MetricCode.unemploymentRate,
    name: "Unemployment",
    lean: "up",
    reason:
      "Payrolls averaged only 47k over three months and November shed jobs. The rate fell only because the labor force shrank. Jobless claims at 181k are still low, so any rise should be slow. The Fed projects 4.1% and then 4.2%.",
    branches: [
      { kind: "base", outcome: "4.0% to 4.3% over the next six months", atLeast: 4, below: 4.3 },
      { kind: "up", outcome: "4.5% or more would trip the Sahm rule", atLeast: 4.5 },
      { kind: "down", outcome: "Under 3.9% if hiring rebounds with growth", below: 3.9 },
    ],
  },
  {
    code: MetricCode.gdpRealQoqAnn,
    name: "Real GDP growth",
    lean: "down",
    reason:
      "Q3 was unusually strong. Real consumer spending was flat in October and real wages are falling, though retail control sales rose 0.7% in November. The Fed projects 2.5% for 2027, slower but still solid.",
    branches: [
      { kind: "base", outcome: "2% to 3% annualized in Q4 and early 2027", atLeast: 2, below: 3 },
      {
        kind: "up",
        outcome: "Above 3.5% if spending and capital investment stay hot",
        atLeast: 3.5,
      },
      { kind: "down", outcome: "Under 1% if higher rates and energy prices bite", below: 1 },
    ],
  },
  {
    code: MetricCode.policyRateTargetUpper,
    name: "Fed funds rate",
    lean: "up",
    reason:
      "Markets price about an 85% chance of a January hike (Trading Economics, Dec 18) and Fed officials have said more increases are likely. The median Fed path is 4.6% at end 2027, one or two more hikes.",
    branches: [
      {
        kind: "base",
        outcome: "4.25–4.50% in January, 4.50–4.75% by mid 2027",
        atLeast: 4.25,
        below: 4.75,
      },
      { kind: "up", outcome: "5% or more if core PCE stays above 3.5%", atLeast: 5 },
      { kind: "down", outcome: "A pause at 4.25% if unemployment climbs fast", below: 4.25 },
    ],
  },
  {
    code: MetricCode.yield10y,
    name: "10-year Treasury yield",
    lean: "flat",
    reason:
      "Near its recent high, pulled up by hikes and pulled down by markets expecting inflation to fade (breakeven 2.13%). The curve is only 16 bp from the 2-year.",
    branches: [
      { kind: "base", outcome: "4.7% to 5.2%", atLeast: 4.7, below: 5.2 },
      {
        kind: "up",
        outcome: "5.25% to 5.5% if inflation expectations break higher",
        atLeast: 5.25,
      },
      { kind: "down", outcome: "4.3% to 4.6% if jobs data weaken", below: 4.6 },
    ],
  },
  {
    code: MetricCode.oilBrent,
    name: "Oil (Brent)",
    lean: "down",
    reason:
      "Brent fell 6% on Dec 11 alone and WTI is near $81. ISM prices paid eased from 75.2 to 70.2. Geopolitical events behind the energy spike can reverse this fast.",
    branches: [
      { kind: "base", outcome: "$75 to $90", atLeast: 75, below: 90 },
      { kind: "up", outcome: "Over $95 on a new supply shock", atLeast: 95 },
      { kind: "down", outcome: "Under $70 if tensions ease and growth slows", below: 70 },
    ],
  },
  {
    code: MetricCode.dollarIndexDxy,
    name: "US dollar (DXY)",
    lean: "flat",
    reason:
      "Supported by Fed hikes and strong US growth, but the ECB (2.75%) and the Bank of Japan (1.50%) hiked this week too, which narrows the rate gap.",
    branches: [
      { kind: "base", outcome: "103 to 108", atLeast: 103, below: 108 },
      {
        kind: "up",
        outcome: "Above 108 if the Fed out-hikes everyone or a global scare hits",
        atLeast: 108,
      },
      {
        kind: "down",
        outcome: "Below 102 if US data slow while Europe and Japan keep hiking",
        below: 102,
      },
    ],
  },
];
