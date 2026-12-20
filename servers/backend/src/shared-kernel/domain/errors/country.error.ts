import { defineError } from "./error-definition";

export const CountryError = {
  invalidIso3: defineError(
    "Validation",
    "Country.InvalidIso3",
    "The country or aggregate ISO3 code is not valid.",
  ),
  invalidIso2: defineError(
    "Validation",
    "Country.InvalidIso2",
    "The country or aggregate ISO2 code is not valid.",
  ),
};
