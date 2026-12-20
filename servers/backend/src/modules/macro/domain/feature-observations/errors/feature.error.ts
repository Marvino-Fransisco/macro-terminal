import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const FeatureError = {
  invalidCode: defineError(
    "Validation",
    "Macro.Feature.InvalidCode",
    "The feature code is not valid.",
  ),
  unsupported: defineError(
    "Validation",
    "Macro.Feature.Unsupported",
    "The feature is not supported for this frequency.",
  ),
  zscoreWindowTooSmall: defineError(
    "Validation",
    "Macro.Feature.ZscoreWindowTooSmall",
    "Z-score window must be at least 2.",
  ),
  pointInTimeComposite: defineError(
    "Validation",
    "Macro.Feature.PointInTimeComposite",
    "Point-in-time composites are not supported.",
  ),
  nonFiniteInput: defineError(
    "Validation",
    "Macro.Feature.NonFiniteInput",
    "Feature input must be finite.",
  ),
  duplicatePeriod: defineError(
    "Validation",
    "Macro.Feature.DuplicatePeriod",
    "Feature input must have unique periods.",
  ),
  invalidLag: defineError(
    "Validation",
    "Macro.Feature.InvalidLag",
    "Lag must be a positive integer.",
  ),
  invalidWindow: defineError(
    "Validation",
    "Macro.Feature.InvalidWindow",
    "Window must be between 1 and 10000.",
  ),
  notAnnualizable: defineError(
    "Validation",
    "Macro.Feature.NotAnnualizable",
    "Annualization requires monthly, quarterly or annual frequency.",
  ),
  emptyMean: defineError("Validation", "Macro.Feature.EmptyMean", "A mean requires values."),
  unsupportedUnit: defineError(
    "Validation",
    "Macro.Feature.UnsupportedUnit",
    "The liquidity unit is not supported.",
  ),
  mismatchedOutputGap: defineError(
    "Validation",
    "Macro.Feature.MismatchedOutputGap",
    "Output gap requires matching real GDP and potential GDP units and base years.",
  ),
};
