import type { Frequency } from "../../shared/enumerations/frequency";
import {
  ANNUAL_COVERAGE_TIER,
  FULL_COVERAGE_TIER,
  NO_COVERAGE_TIER,
} from "../constants/coverage-tier";

export function coverageTier(frequencies: readonly Frequency[]): number {
  if (frequencies.length === 0) {
    return NO_COVERAGE_TIER;
  }

  return frequencies.every((frequency) => frequency === "annual")
    ? ANNUAL_COVERAGE_TIER
    : FULL_COVERAGE_TIER;
}
