import type { Frequency } from "../../shared/enumerations/frequency";
import type { Point } from "../../shared/value-objects/point";
import {
  DOLLAR_INDEX_WEIGHTS,
  GROWTH_TREND,
  IMPULSE_LAG,
  INFLATION_DIVIDE,
  MILLIONS_PER_BILLION,
  MONTHLY,
  PERCENT,
  SAHM_THRESHOLD,
} from "./feature-parameters";
import type { FeatureDefinition } from "../value-objects/feature-definition";
import {
  combine,
  dollarIndex,
  payrollsChange,
  regime,
  sahm,
  spread,
  taylorRate,
  taylorRateFromUnemployment,
} from "../value-objects/composites";
import { difference, growth, yoy } from "../value-objects/growth";

const BREAKEVEN_10Y = "BREAKEVEN_10Y";
const TAYLOR_UNEMPLOYMENT_RATE = "TAYLOR_UNEMPLOYMENT_RATE";
const AVG_HOURLY_EARNINGS = "AVG_HOURLY_EARNINGS";
const CPI_CORE = "CPI_CORE";
const CPI_HEADLINE = "CPI_HEADLINE";
const GDP_POTENTIAL = "GDP_POTENTIAL";
const GDP_NOMINAL = "GDP_NOMINAL";
const EQUITY_MARKET_VALUE = "EQUITY_MARKET_VALUE";
const CORPORATE_PROFITS = "CORPORATE_PROFITS";
const GDP_REAL = "GDP_REAL";
const GROWTH_IMPULSE = "GROWTH_IMPULSE";
const INDUSTRIAL_PRODUCTION = "INDUSTRIAL_PRODUCTION";
const INFLATION_IMPULSE = "INFLATION_IMPULSE";
const NONFARM_PAYROLLS = "NONFARM_PAYROLLS";
const OUTPUT_GAP = "OUTPUT_GAP";
const PCE_PRICE_CORE = "PCE_PRICE_CORE";
const POLICY_RATE = "POLICY_RATE";
const REAL_POLICY_RATE = "REAL_POLICY_RATE";
const SAHM_RULE = "SAHM_RULE";
const SPREAD_10Y_2Y = "SPREAD_10Y_2Y";
const TAYLOR_RATE = "TAYLOR_RATE";
const UNEMPLOYMENT_RATE = "UNEMPLOYMENT_RATE";
const YIELD_10Y = "YIELD_10Y";

const sameFrequency =
  (frequency: Frequency) =>
  (...codes: readonly string[]): Readonly<Record<string, Frequency>> =>
    Object.fromEntries(codes.map((code) => [code, frequency]));

const monthly = sameFrequency(MONTHLY);
const QUARTERLY: Frequency = "quarterly";
const quarterly = sameFrequency(QUARTERLY);
const monthlyYoy = (points: Point[]) => yoy(points, MONTHLY);
const quarterlyGrowth = (points: Point[]) => growth(points, QUARTERLY, 1, true);
const impulse = (points: Point[]) => difference(points, MONTHLY, IMPULSE_LAG);

export const FEATURE_DEFINITIONS: readonly FeatureDefinition[] = [
  {
    code: SPREAD_10Y_2Y,
    inputs: [YIELD_10Y, "YIELD_2Y"],
    compute: (i) => spread(i.YIELD_10Y!, i.YIELD_2Y!),
  },
  {
    code: "SPREAD_10Y_3M",
    inputs: [YIELD_10Y, "YIELD_3M"],
    compute: (i) => spread(i.YIELD_10Y!, i.YIELD_3M!),
  },
  {
    code: "INVERSION_10Y_2Y",
    inputs: [SPREAD_10Y_2Y],
    compute: (i) => i.SPREAD_10Y_2Y!.map((p) => ({ ...p, value: p.value < 0 ? 1 : 0 })),
  },
  {
    code: REAL_POLICY_RATE,
    inputs: [POLICY_RATE, PCE_PRICE_CORE],
    frequencies: monthly(PCE_PRICE_CORE),
    compute: (i) => spread(i.POLICY_RATE!, monthlyYoy(i.PCE_PRICE_CORE!)),
  },
  {
    code: REAL_POLICY_RATE,
    inputs: [POLICY_RATE, CPI_HEADLINE],
    frequencies: monthly(CPI_HEADLINE),
    compute: (i) => spread(i.POLICY_RATE!, monthlyYoy(i.CPI_HEADLINE!)),
  },
  {
    code: "REAL_WAGE_GROWTH",
    inputs: [AVG_HOURLY_EARNINGS, CPI_HEADLINE],
    frequencies: monthly(AVG_HOURLY_EARNINGS, CPI_HEADLINE),
    compute: (i) => spread(monthlyYoy(i.AVG_HOURLY_EARNINGS!), monthlyYoy(i.CPI_HEADLINE!)),
  },
  {
    code: OUTPUT_GAP,
    inputs: [GDP_REAL, GDP_POTENTIAL],
    frequencies: quarterly(GDP_REAL, GDP_POTENTIAL),
    compute: (i) =>
      combine([i.GDP_REAL!, i.GDP_POTENTIAL!], ([actual, potential]) =>
        potential === 0 ? undefined : PERCENT * (actual! / potential! - 1),
      ),
  },
  {
    code: TAYLOR_RATE,
    inputs: [PCE_PRICE_CORE, OUTPUT_GAP],
    frequencies: monthly(PCE_PRICE_CORE),
    compute: (i) =>
      combine([monthlyYoy(i.PCE_PRICE_CORE!), i.OUTPUT_GAP!], ([inflation, gap]) =>
        taylorRate(inflation!, gap!),
      ),
  },
  {
    code: "TAYLOR_GAP",
    inputs: [POLICY_RATE, TAYLOR_RATE],
    compute: (i) => spread(i.POLICY_RATE!, i.TAYLOR_RATE!),
  },
  {
    code: "NET_LIQUIDITY",
    inputs: ["CENTRAL_BANK_ASSETS", "TREASURY_GENERAL_ACCOUNT", "REVERSE_REPO_OVERNIGHT"],
    compute: (i) =>
      combine(
        [i.CENTRAL_BANK_ASSETS!, i.TREASURY_GENERAL_ACCOUNT!, i.REVERSE_REPO_OVERNIGHT!],
        ([assets, tga, rrp]) => assets! - tga! - rrp!,
      ),
  },
  {
    code: SAHM_RULE,
    inputs: [UNEMPLOYMENT_RATE],
    frequencies: monthly(UNEMPLOYMENT_RATE),
    compute: (i) => sahm(i.UNEMPLOYMENT_RATE!),
  },
  {
    code: "SAHM_SIGNAL",
    inputs: [SAHM_RULE],
    compute: (i) => i.SAHM_RULE!.map((p) => ({ ...p, value: p.value >= SAHM_THRESHOLD ? 1 : 0 })),
  },
  {
    code: "PAYROLLS_CHANGE_3M_AVG",
    inputs: [NONFARM_PAYROLLS],
    frequencies: monthly(NONFARM_PAYROLLS),
    compute: (i) => payrollsChange(i.NONFARM_PAYROLLS!),
  },
  {
    code: GROWTH_IMPULSE,
    inputs: [INDUSTRIAL_PRODUCTION],
    frequencies: monthly(INDUSTRIAL_PRODUCTION),
    compute: (i) => impulse(monthlyYoy(i.INDUSTRIAL_PRODUCTION!)),
  },
  {
    code: INFLATION_IMPULSE,
    inputs: [CPI_CORE],
    frequencies: monthly(CPI_CORE),
    compute: (i) => impulse(monthlyYoy(i.CPI_CORE!)),
  },
  {
    code: "INFLATION_HEADLINE_GAP",
    inputs: [CPI_HEADLINE, CPI_CORE],
    frequencies: monthly(CPI_HEADLINE, CPI_CORE),
    compute: (i) => spread(monthlyYoy(i.CPI_HEADLINE!), monthlyYoy(i.CPI_CORE!)),
  },
  {
    code: "INFLATION_MARKET_GAP",
    inputs: [BREAKEVEN_10Y, CPI_HEADLINE],
    frequencies: monthly(CPI_HEADLINE),
    compute: (i) => spread(i.BREAKEVEN_10Y!, monthlyYoy(i.CPI_HEADLINE!)),
  },
  {
    code: "MISERY_INDEX",
    inputs: [CPI_HEADLINE, UNEMPLOYMENT_RATE],
    frequencies: monthly(CPI_HEADLINE, UNEMPLOYMENT_RATE),
    compute: (i) =>
      combine(
        [monthlyYoy(i.CPI_HEADLINE!), i.UNEMPLOYMENT_RATE!],
        ([prices, jobs]) => prices! + jobs!,
      ),
  },
  {
    code: TAYLOR_UNEMPLOYMENT_RATE,
    inputs: [PCE_PRICE_CORE, UNEMPLOYMENT_RATE],
    frequencies: monthly(PCE_PRICE_CORE, UNEMPLOYMENT_RATE),
    compute: (i) =>
      combine([monthlyYoy(i.PCE_PRICE_CORE!), i.UNEMPLOYMENT_RATE!], ([inflation, unemployment]) =>
        taylorRateFromUnemployment(inflation!, unemployment!),
      ),
  },
  {
    code: "TAYLOR_POLICY_SHORTFALL",
    inputs: [TAYLOR_UNEMPLOYMENT_RATE, POLICY_RATE],
    compute: (i) => spread(i.TAYLOR_UNEMPLOYMENT_RATE!, i.POLICY_RATE!),
  },
  {
    code: "GROWTH_INFLATION_REGIME",
    inputs: [GDP_REAL, PCE_PRICE_CORE],
    frequencies: { ...quarterly(GDP_REAL), ...monthly(PCE_PRICE_CORE) },
    compute: (i) =>
      combine([quarterlyGrowth(i.GDP_REAL!), monthlyYoy(i.PCE_PRICE_CORE!)], ([pace, inflation]) =>
        regime(pace! - GROWTH_TREND, inflation! - INFLATION_DIVIDE),
      ),
  },
  {
    code: "DOLLAR_INDEX_DXY",
    inputs: Object.keys(DOLLAR_INDEX_WEIGHTS),
    compute: (i) =>
      combine(
        Object.keys(DOLLAR_INDEX_WEIGHTS).map((code) => i[code]!),
        dollarIndex,
      ),
  },
  {
    code: "EQUITY_VALUE_TO_GDP",
    inputs: [EQUITY_MARKET_VALUE, GDP_NOMINAL],
    frequencies: quarterly(EQUITY_MARKET_VALUE, GDP_NOMINAL),
    compute: (i) =>
      combine([i.EQUITY_MARKET_VALUE!, i.GDP_NOMINAL!], ([shares, output]) =>
        output! > 0 ? (PERCENT * shares!) / MILLIONS_PER_BILLION / output! : undefined,
      ),
  },
  {
    code: "PROFIT_YIELD",
    inputs: [CORPORATE_PROFITS, EQUITY_MARKET_VALUE],
    frequencies: quarterly(CORPORATE_PROFITS, EQUITY_MARKET_VALUE),
    compute: (i) =>
      combine([i.CORPORATE_PROFITS!, i.EQUITY_MARKET_VALUE!], ([profits, shares]) =>
        shares! > 0 ? (PERCENT * profits! * MILLIONS_PER_BILLION) / shares! : undefined,
      ),
  },
  {
    code: "REGIME",
    inputs: [GROWTH_IMPULSE, INFLATION_IMPULSE],
    compute: (i) =>
      combine([i.GROWTH_IMPULSE!, i.INFLATION_IMPULSE!], ([growth, inflation]) =>
        regime(growth!, inflation!),
      ),
  },
];
