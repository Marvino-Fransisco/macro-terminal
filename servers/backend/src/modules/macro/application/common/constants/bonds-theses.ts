import { MetricCode } from "./metric-codes";
import type { Thesis } from "../../../domain/shared/value-objects/thesis";

export const BONDS_THESES: readonly Thesis[] = [
  {
    title: "Short-end yields and the Fed",
    driverCodes: [MetricCode.yield2y, MetricCode.policyRate],
    claim:
      "If the Fed hikes twice more, the 2-year rises toward 5.0–5.2% and the curve flattens or inverts. Short bonds lose a little, long bonds are mixed.",
    conditions: [{ code: MetricCode.policyRateTargetUpper, atLeast: 4.75 }],
    antitheses: [
      {
        trigger: "If the Fed pauses at 4.25%",
        outcome: "2-year falls toward 4.3%, curve steepens, short bonds rally.",
        conditions: [],
      },
      {
        trigger: "If the Fed cuts on job losses",
        outcome: "2-year drops fast; best time to own short and medium bonds.",
        conditions: [],
      },
    ],
    watch: "January FOMC pricing, jobs report.",
    analog:
      "1994: the Fed doubled rates and bonds had one of their worst years. 2019: a fast pause and cut rallied the 2-year.",
  },
  {
    title: "Inflation and long yields",
    driverCodes: [MetricCode.cpiHeadlineYoy, MetricCode.breakeven10y],
    claim:
      "If CPI goes back above 4.5%, inflation expectations rise and the 10-year can move to 5.25–5.5%, causing losses on long bonds.",
    conditions: [{ code: MetricCode.cpiHeadlineYoy, atLeast: 4.5 }],
    antitheses: [
      {
        trigger: "If CPI falls under 3%",
        outcome: "10-year 4.3–4.6%, long bonds rally.",
        conditions: [{ code: MetricCode.cpiHeadlineYoy, below: 3 }],
      },
      {
        trigger: "If CPI stays in 3–4%",
        outcome: "10-year 4.7–5.2%; you mostly earn the coupon.",
        conditions: [{ code: MetricCode.cpiHeadlineYoy, atLeast: 3, below: 4 }],
      },
    ],
    watch: "CPI, breakevens, oil.",
    analog: "2022: inflation shock pushed the 10-year from about 1.5% to about 3.9%.",
  },
  {
    title: "Labor market cracks",
    driverCodes: [MetricCode.unemploymentRate, MetricCode.sahmRule],
    claim:
      "If unemployment climbs to 4.5% or more, the Sahm rule triggers, markets price cuts and the 10-year can fall under 4.3%. Long bonds are the classic recession hedge.",
    conditions: [{ code: MetricCode.unemploymentRate, atLeast: 4.5 }],
    antitheses: [
      {
        trigger: "If unemployment holds near 4.0%",
        outcome: "Yields stay high; no recession rally.",
        conditions: [{ code: MetricCode.unemploymentRate, atLeast: 3.8, below: 4.3 }],
      },
    ],
    watch: "Payrolls, claims above 250k.",
    analog: "2001, 2008, 2020: Treasuries rallied as unemployment jumped.",
  },
  {
    title: "TIPS vs regular Treasuries",
    driverCodes: [MetricCode.breakeven10y, MetricCode.cpiHeadlineYoy],
    claim:
      "If inflation stays above about 2.5% on average, TIPS beat regular Treasuries, because the market is only pricing about 2.1%.",
    conditions: [{ code: MetricCode.cpiHeadlineYoy, atLeast: 2.5 }],
    antitheses: [
      {
        trigger: "If inflation drops fast to 2%",
        outcome: "Regular Treasuries beat TIPS.",
        conditions: [{ code: MetricCode.cpiHeadlineYoy, below: 2.1 }],
      },
      {
        trigger: "Either way",
        outcome:
          "A real yield near 2.9% is high by post-2008 standards, which makes TIPS a reasonable long-run hold.",
        conditions: [],
      },
    ],
    watch: "Breakevens vs CPI trend.",
    analog: "2021: low breakevens before an inflation surge made TIPS the winners.",
  },
];
