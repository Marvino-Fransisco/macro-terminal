import { REGIMES } from "./feature-parameters";

export const REGIME_NAMES = [
  { regime: REGIMES.growthUpInflationUp, name: "Overheating" },
  { regime: REGIMES.growthUpInflationDown, name: "Goldilocks" },
  { regime: REGIMES.growthDownInflationUp, name: "Stagflation" },
  { regime: REGIMES.growthDownInflationDown, name: "Slowdown" },
] as const;
