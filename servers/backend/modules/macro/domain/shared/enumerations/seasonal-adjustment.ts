export const ADJUSTMENTS = [
  "sa",
  "nsa",
  "saar",
  "unknown"
] as const ;

export type SeasonalAdjustment = (typeof ADJUSTMENTS)[number];
