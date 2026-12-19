import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const FeatureError = {
  invalidCode: defineError("Validation", "Feature.InvalidCode", "The feature code is not valid."),
  unsupported: defineError("Validation", "Feature.Unsupported", "The feature is not supported for this frequency."),
  zscoreWindowTooSmall: defineError("Validation", "Feature.ZscoreWindowTooSmall", "Z-score window must be at least 2."),
  pointInTimeComposite: defineError("Validation", "Feature.PointInTimeComposite", "Point-in-time composites are not supported."),
  nonFiniteInput: defineError("Validation", "Feature.NonFiniteInput", "Feature input must be finite."),
  duplicatePeriod: defineError("Validation", "Feature.DuplicatePeriod", "Feature input must have unique periods."),
  invalidLag: defineError("Validation", "Feature.InvalidLag", "Lag must be a positive integer."),
  invalidWindow: defineError("Validation", "Feature.InvalidWindow", "Window must be between 1 and 10000."),
  notAnnualizable: defineError("Validation", "Feature.NotAnnualizable", "Annualization requires monthly, quarterly or annual frequency."),
  emptyMean: defineError("Validation", "Feature.EmptyMean", "A mean requires values."),
  unsupportedUnit: defineError("Validation", "Feature.UnsupportedUnit", "The liquidity unit is not supported."),
  mismatchedOutputGap: defineError("Validation", "Feature.MismatchedOutputGap", "Output gap requires matching real GDP and potential GDP units and base years."),
};
