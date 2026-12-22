import { MetricCode } from "./metric-codes";

export const DATA_RELEASES = [
  {
    code: "cpi",
    name: "CPI inflation report",
    providerSeriesId: "CPIAUCSL",
    releaseId: "10",
    metricCode: MetricCode.cpiHeadlineYoy,
    measure: "Yearly CPI inflation against the month before",
  },
  {
    code: "jobs",
    name: "Jobs report (NFP)",
    providerSeriesId: "PAYEMS",
    releaseId: "50",
    metricCode: MetricCode.payrollsChange,
    measure: "Jobs added against the month before",
  },
] as const;

export const POLICY_MEETING = {
  code: "fomc",
  name: "Fed decision (FOMC)",
  measure: "What the Fed did with its rate",
} as const;

export const REACTION_CODES = [
  MetricCode.sp500Index,
  MetricCode.policyRateTargetUpper,
  ...DATA_RELEASES.map(({ metricCode }) => metricCode),
];

export const RATE_CHANGE_DELAY_DAYS = 1;
export const LONGEST_MONTH_DAYS = 31;

export const Outcome = {
  higher: "higher",
  same: "same",
  lower: "lower",
  raised: "raised",
  held: "held",
  cut: "cut",
} as const;
