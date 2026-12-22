export const YIELD_MATURITIES = [
  { code: "YIELD_1M", maturity: "1M" },
  { code: "YIELD_3M", maturity: "3M" },
  { code: "YIELD_1Y", maturity: "1Y" },
  { code: "YIELD_2Y", maturity: "2Y" },
  { code: "YIELD_5Y", maturity: "5Y" },
  { code: "YIELD_10Y", maturity: "10Y" },
  { code: "YIELD_30Y", maturity: "30Y" },
] as const;

export const YIELD_CODES: readonly string[] = YIELD_MATURITIES.map(({ code }) => code);

export const YIELD_LINES = [
  { name: "Latest", daysAgo: 0 },
  { name: "3 months ago", daysAgo: 91 },
  { name: "1 year ago", daysAgo: 365 },
] as const;
