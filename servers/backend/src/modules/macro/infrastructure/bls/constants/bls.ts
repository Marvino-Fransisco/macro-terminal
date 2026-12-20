export const REGISTERED_YEARS = 20;
export const OPEN_YEARS = 10;
export const FIRST_YEAR = 1948;
export const BLS_REGISTERED = { span: REGISTERED_YEARS, reach: Infinity } as const;
export const BLS_OPEN = { span: OPEN_YEARS, reach: OPEN_YEARS } as const;
export const SUCCEEDED = "REQUEST_SUCCEEDED";
export const BLS_UNITS: ReadonlyMap<string, string> = new Map(
  Object.entries({
    LNS14000000: "Percent",
    CES0000000001: "Thousands of Persons",
    CES0500000003: "Dollars per Hour",
  }),
);
export const PRICE_INDEX_UNIT = "Index 1982-1984=100";
