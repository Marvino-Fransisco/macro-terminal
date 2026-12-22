export const EURO_AREA_ISO3 = "EMU";
export const EURO = "EUR";

export const EURO_MEMBERS: ReadonlySet<string> = new Set(
  "AUT BEL BGR CYP DEU ESP EST FIN FRA GRC HRV IRL ITA LTU LUX LVA MLT NLD PRT SVK SVN".split(" "),
);

export const MAJOR_CURRENCIES: ReadonlySet<string> = new Set(
  "USD EUR GBP JPY CHF CAD AUD NZD".split(" "),
);

export const CURRENCIES_BY_ISO3: ReadonlyMap<string, string> = new Map(
  Object.entries({
    USA: "USD",
    EMU: EURO,
    GBR: "GBP",
    JPN: "JPY",
    CHE: "CHF",
    CAN: "CAD",
    AUS: "AUD",
    NZL: "NZD",
    SWE: "SEK",
    NOR: "NOK",
    DNK: "DKK",
    ISL: "ISK",
    POL: "PLN",
    CZE: "CZK",
    HUN: "HUF",
    ROU: "RON",
    SRB: "RSD",
    MKD: "MKD",
    TUR: "TRY",
    ISR: "ILS",
    ZAF: "ZAR",
    MEX: "MXN",
    BRA: "BRL",
    CHL: "CLP",
    COL: "COP",
    PER: "PEN",
    CHN: "CNY",
    HKG: "HKD",
    KOR: "KRW",
    IND: "INR",
    IDN: "IDR",
    MYS: "MYR",
    THA: "THB",
    PHL: "PHP",
    SGP: "SGD",
    SAU: "SAR",
    KWT: "KWD",
    RUS: "RUB",
  }),
);

const US_DOLLAR = "the US dollar";
const EURO_NAME = "the euro";

export const PEGS: ReadonlyMap<string, string> = new Map(
  Object.entries({
    HKD: US_DOLLAR,
    SAR: US_DOLLAR,
    KWD: "a basket of currencies",
    DKK: EURO_NAME,
    MKD: EURO_NAME,
  }),
);
