import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const IndicatorError = {
  invalidCode: defineError(
    "Validation",
    "Macro.Indicator.InvalidCode",
    "The indicator code is not valid.",
  ),
  invalidCategory: defineError(
    "Validation",
    "Macro.Indicator.InvalidCategory",
    "The category is not valid.",
  ),
  invalidCatalogEntry: defineError(
    "Validation",
    "Macro.Indicator.InvalidCatalogEntry",
    "The catalog entry is not valid.",
  ),
  notSeeded: defineError("NotFound", "Macro.Indicator.NotSeeded", "Run the reference seed first."),
};
