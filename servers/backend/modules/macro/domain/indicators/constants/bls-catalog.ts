import type { Frequency } from "../../shared/enumerations/frequency";
import type { Category } from "../enumerations/category";

const MONTHLY: Frequency = "monthly";
const INFLATION: Category = "inflation";
const LABOR: Category = "labor";

export const BLS_CATALOG = [
  { code: "CPI_HEADLINE", blsId: "CUSR0000SA0", category: INFLATION, frequency: MONTHLY },
  { code: "CPI_CORE", blsId: "CUSR0000SA0L1E", category: INFLATION, frequency: MONTHLY },
  { code: "CPI_ENERGY", blsId: "CUSR0000SA0E", category: INFLATION, frequency: MONTHLY },
  { code: "CPI_SHELTER", blsId: "CUSR0000SAH1", category: INFLATION, frequency: MONTHLY },
  { code: "UNEMPLOYMENT_RATE", blsId: "LNS14000000", category: LABOR, frequency: MONTHLY },
  { code: "NONFARM_PAYROLLS", blsId: "CES0000000001", category: LABOR, frequency: MONTHLY },
  { code: "AVG_HOURLY_EARNINGS", blsId: "CES0500000003", category: LABOR, frequency: MONTHLY },
] as const;
