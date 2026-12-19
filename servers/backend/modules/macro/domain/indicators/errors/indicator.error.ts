import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const IndicatorError = {
  invalidCode: defineError("Validation", "Indicator.InvalidCode", "The indicator code is not valid."),
  invalidCategory: defineError("Validation", "Indicator.InvalidCategory", "The category is not valid."),
  invalidCatalogEntry: defineError("Validation", "Indicator.InvalidCatalogEntry", "The catalog entry is not valid."),
  notSeeded: defineError("NotFound", "Indicator.NotSeeded", "Run the reference seed first."),
};
