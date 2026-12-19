import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { MacroError } from "../errors/macro.error";
import { ADJUSTMENTS } from "../constants/seasonal-adjustment";

export type SeasonalAdjustment = typeof ADJUSTMENTS[number];

export function createSeasonalAdjustment(value: string): SeasonalAdjustment {
  if (!ADJUSTMENTS.includes(value as SeasonalAdjustment)) {
    throw new ErrorException(MacroError.invalidSeasonalAdjustment).with({ value });
  }
  return value as SeasonalAdjustment;
}
