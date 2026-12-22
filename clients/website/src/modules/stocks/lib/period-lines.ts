import type { PeriodLine } from "../components/period-table";
import { formatMoney, formatShare } from "./format";

const EPS_DECIMALS = 2;

export const YEAR_LINES: PeriodLine[] = [
  { label: "Revenue", value: ({ revenue }) => formatMoney(revenue) },
  { label: "Revenue growth", value: ({ revenueGrowth }) => formatShare(revenueGrowth) },
  { label: "Gross margin", value: ({ grossMargin }) => formatShare(grossMargin) },
  { label: "Operating margin", value: ({ operatingMargin }) => formatShare(operatingMargin) },
  { label: "Net income", value: ({ netIncome }) => formatMoney(netIncome) },
  { label: "Net margin", value: ({ netMargin }) => formatShare(netMargin) },
  {
    label: "Earnings per share",
    value: ({ earningsPerShare }) => (earningsPerShare === null ? "–" : `$${earningsPerShare.toFixed(EPS_DECIMALS)}`),
  },
  { label: "Free cash flow", value: ({ freeCashFlow }) => formatMoney(freeCashFlow) },
  { label: "Share buybacks", value: ({ buybacks }) => formatMoney(buybacks) },
  { label: "Dividends paid", value: ({ dividends }) => formatMoney(dividends) },
  { label: "Cash", value: ({ cash }) => formatMoney(cash) },
  { label: "Long-term debt", value: ({ debt }) => formatMoney(debt) },
  { label: "Debt against equity", value: ({ debtToEquity }) => formatShare(debtToEquity) },
  { label: "Return on equity", value: ({ returnOnEquity }) => formatShare(returnOnEquity) },
];

const QUARTER_LABELS = new Set(["Revenue", "Gross margin", "Operating margin", "Net income", "Earnings per share"]);

export const QUARTER_LINES: PeriodLine[] = [
  ...YEAR_LINES.filter(({ label }) => QUARTER_LABELS.has(label)),
  { label: "Revenue against a year before", value: ({ revenueGrowth }) => formatShare(revenueGrowth) },
];
