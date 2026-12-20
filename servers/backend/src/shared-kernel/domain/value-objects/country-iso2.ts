import { ErrorException } from "../errors/error-exception";
import { CountryError } from "../errors/country.error";
import { COUNTRY_ISO2_LENGTH } from "../constants/country";

export type CountryIso2 = string & { readonly __brand: "CountryIso2" };

export function createCountryIso2(value: string): CountryIso2 {
  const normalized = value.trim().toUpperCase();

  if (normalized.length !== COUNTRY_ISO2_LENGTH || !/^[A-Z0-9]{2}$/.test(normalized)) {
    throw new ErrorException(CountryError.invalidIso2).with({ value });
  }

  return normalized as CountryIso2;
}
