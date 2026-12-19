export const SUPPORTED_CURRENCIES = [
  "USD",
  "IDR",
  "EUR",
  "JPY",
  "GBP",
] as const;

export type Currency = (typeof SUPPORTED_CURRENCIES)[number];
