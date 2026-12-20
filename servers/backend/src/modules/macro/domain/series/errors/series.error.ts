import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const SeriesError = {
  invalidPriority: defineError(
    "Validation",
    "Macro.Series.InvalidPriority",
    "Priority must be a positive integer.",
  ),
  notFound: defineError(
    "NotFound",
    "Macro.Series.NotFound",
    "No redistributable series was found.",
  ),
  notComparable: defineError(
    "NotFound",
    "Macro.Series.NotComparable",
    "Not every requested country has comparable redistributable data.",
  ),
  tooFewOrManyCountries: defineError(
    "Validation",
    "Macro.Series.TooFewOrManyCountries",
    "Compare requires 2 to 20 distinct countries.",
  ),
  mismatchedComparison: defineError(
    "Validation",
    "Macro.Series.MismatchedComparison",
    "Comparison requires matching frequency, unit and seasonal adjustment.",
  ),
  runNotCreated: defineError(
    "Unavailable",
    "Macro.Series.RunNotCreated",
    "The ingestion run could not be created.",
  ),
};
