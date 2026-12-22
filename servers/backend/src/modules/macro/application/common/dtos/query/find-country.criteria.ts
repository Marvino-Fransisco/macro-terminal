import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";

export type FindCountryCriteria = {
  readonly iso3: CountryIso3;
};
