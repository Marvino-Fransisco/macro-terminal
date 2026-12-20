export const PROVIDERS = [
  "fred",
  "worldbank",
  "bls",
  "bea",
  "treasury",
  "census",
  "eia",
  "imf",
  "oecd",
  "bis",
  "ecb",
  "eurostat",
] as const;

export type Provider = (typeof PROVIDERS)[number];
