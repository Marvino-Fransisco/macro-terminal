export const CATEGORIES = [
  "growth",
  "labor",
  "inflation",
  "rates",
  "credit",
  "housing",
  "external",
  "fiscal",
  "energy",
  "cycle",
  "population",
] as const;

export type Category = (typeof CATEGORIES)[number];
