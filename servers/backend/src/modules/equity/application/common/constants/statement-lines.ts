import { LineKey } from "../../../domain/shared/constants/line-keys";
import type { StatementLine } from "../../../domain/shared/value-objects/company-period";

const line =
  (isInstant: boolean, isAdditive: boolean) =>
  (key: string, ...tags: string[]): StatementLine => ({ key, tags, isInstant, isAdditive });

const flow = line(false, true);
const rate = line(false, false);
const level = line(true, false);

export const STATEMENT_LINES: readonly StatementLine[] = [
  flow(
    LineKey.revenue,
    "RevenueFromContractWithCustomerExcludingAssessedTax",
    "Revenues",
    "SalesRevenueNet",
    "RevenueFromContractWithCustomerIncludingAssessedTax",
  ),
  flow(LineKey.netIncome, "NetIncomeLoss", "ProfitLoss"),
  flow(LineKey.grossProfit, "GrossProfit"),
  flow(LineKey.operatingIncome, "OperatingIncomeLoss"),
  rate(LineKey.earningsPerShare, "EarningsPerShareDiluted"),
  flow(LineKey.operatingCashFlow, "NetCashProvidedByUsedInOperatingActivities"),
  flow(LineKey.capitalSpending, "PaymentsToAcquirePropertyPlantAndEquipment"),
  flow(LineKey.dividends, "PaymentsOfDividends", "PaymentsOfDividendsCommonStock"),
  flow(LineKey.buybacks, "PaymentsForRepurchaseOfCommonStock"),
  rate(LineKey.shares, "WeightedAverageNumberOfDilutedSharesOutstanding"),
  level(LineKey.assets, "Assets"),
  level(LineKey.liabilities, "Liabilities"),
  level(LineKey.equity, "StockholdersEquity"),
  level(LineKey.cash, "CashAndCashEquivalentsAtCarryingValue"),
  level(LineKey.debt, "LongTermDebt", "LongTermDebtNoncurrent"),
];

export const STATEMENT_TAGS: readonly string[] = STATEMENT_LINES.flatMap(({ tags }) => tags);
