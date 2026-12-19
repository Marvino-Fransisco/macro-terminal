export const FREQUENCIES = [
  "daily",
  "weekly",
  "monthly",
  "quarterly",
  "annual",
  "irregular",
] as const;

export type Frequency = (typeof FREQUENCIES)[number];
