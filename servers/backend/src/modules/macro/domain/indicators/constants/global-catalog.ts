import type { Frequency } from "../../shared/enumerations/frequency";
import type { Provider } from "../../shared/enumerations/provider";
import type { Category } from "../enumerations/category";

export type GlobalCatalogEntry = {
  readonly code: string;
  readonly provider: Provider;
  readonly frequency: Frequency;
  readonly category: Category;
  readonly unit: string;
  readonly methodology: string;
  readonly areas: ReadonlySet<string>;
  readonly toSeriesId: (area: string) => string;
};

const RATES: Category = "rates";
const MONTHLY: Frequency = "monthly";
const PERCENT = "Percent";
const areas = (list: string): ReadonlySet<string> => new Set(list.split(" "));

export const EURO_AREA_ISO2 = "XC";
export const BIS_EURO_AREA = "XM";

export const GLOBAL_CATALOG: readonly GlobalCatalogEntry[] = [
  {
    code: "CENTRAL_BANK_RATE",
    provider: "bis",
    frequency: "daily",
    category: RATES,
    unit: "Percent per year",
    methodology: "BIS central bank policy rates, daily, published about a week later",
    areas: areas(
      "AU BR CA CH CL CN CO CZ DK GB HK HU ID IL IN IS JP KR KW MK MX MY NO NZ PE PH PL RO RS RU SA SE TH TR US XM ZA",
    ),
    toSeriesId: (area) => `WS_CBPOL/D.${area}`,
  },
  {
    code: "CPI_INFLATION_YOY",
    provider: "bis",
    frequency: MONTHLY,
    category: "inflation",
    unit: PERCENT,
    methodology: "BIS consumer prices, change over a year",
    areas: areas(
      "AE AR AT AU BE BG BR CA CH CL CN CO CY CZ DE DK DZ EE ES FI FR GB GR HK HR HU ID IE IL IN IS IT JP KR KW LT LU LV MA MK MT MX MY NL NO NZ PE PH PL PT RO RS RU SA SE SG SI SK TH TR US XM ZA",
    ),
    toSeriesId: (area) => `WS_LONG_CPI/M.${area}.771`,
  },
  {
    code: "GOV_YIELD_10Y",
    provider: "fred",
    frequency: MONTHLY,
    category: RATES,
    unit: PERCENT,
    methodology: "OECD long-term government bond yields, 10-year, from FRED",
    areas: areas(
      "AT AU BE CA CH CL CZ DE DK ES FI FR GB GR HU IE IL IT JP KR MX NL NO NZ PL PT SE US ZA",
    ),
    toSeriesId: (area) => `IRLTLT01${area}M156N`,
  },
  {
    code: "UNEMPLOYMENT_RATE",
    provider: "fred",
    frequency: MONTHLY,
    category: "labor",
    unit: PERCENT,
    methodology: "OECD harmonized unemployment rate, seasonally adjusted, from FRED",
    areas: areas("AT AU BE CA CL CZ DE DK ES FI FR GB GR HU IE IL IT JP KR MX NL NO PL PT SE TR"),
    toSeriesId: (area) => `LRHUTTTT${area}M156S`,
  },
];
