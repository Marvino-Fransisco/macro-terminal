import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const MacroError = {
  marketNotFound: defineError(
    "NotFound",
    "Macro.MarketNotFound",
    "This market has no weather reading.",
  ),
  invalidFrequency: defineError(
    "Validation",
    "Macro.InvalidFrequency",
    "The frequency is not valid.",
  ),
  invalidDate: defineError(
    "Validation",
    "Macro.InvalidDate",
    "The date must be a valid YYYY-MM-DD date.",
  ),
  invalidRange: defineError(
    "Validation",
    "Macro.InvalidRange",
    "The start date must not exceed the end date.",
  ),
  invalidPoint: defineError(
    "Validation",
    "Macro.InvalidPoint",
    "The value must be a finite number.",
  ),
  invalidProvider: defineError(
    "Validation",
    "Macro.InvalidProvider",
    "The data provider is not valid.",
  ),
  invalidSeasonalAdjustment: defineError(
    "Validation",
    "Macro.InvalidSeasonalAdjustment",
    "The seasonal adjustment is not valid.",
  ),
  conflictingValues: defineError(
    "Conflict",
    "Macro.ConflictingValues",
    "The provider returned two values for one period.",
  ),
  sameDayRevision: defineError(
    "Conflict",
    "Macro.SameDayRevision",
    "Conflicting same-day revision: history is kept per date and cannot hold two values for one day.",
  ),
};
