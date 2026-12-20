import { defineError } from "./error-definition";
import { MAX_LOCALE_LENGTH } from "../constants/locale";

export const LocaleError = {
  invalid: defineError("Validation", "Locale.Invalid", "The locale is not valid."),
  tooLong: defineError(
    "Validation",
    "Locale.TooLong",
    `Locale must be at most ${MAX_LOCALE_LENGTH} characters long.`,
  ),
};
