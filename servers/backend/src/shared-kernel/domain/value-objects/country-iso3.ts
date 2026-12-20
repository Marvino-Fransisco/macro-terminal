import { ErrorException } from "../errors/error-exception";
import { CountryError } from "../errors/country.error";
import { COUNTRY_ISO3_LENGTH } from "../constants/country";

export type CountryIso3 = string & { readonly __brand: "CountryIso3" };

export function createCountryIso3(value: string): CountryIso3 {
  const normalized = value.trim().toUpperCase();

  if (normalized.length !== COUNTRY_ISO3_LENGTH || !/^[A-Z]{3}$/.test(normalized)) {
    throw new ErrorException(CountryError.invalidIso3).with({ value });
  }

  return normalized as CountryIso3;
}
