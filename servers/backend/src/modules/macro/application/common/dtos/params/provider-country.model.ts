import type { Currency } from "@/shared-kernel/domain/enumerations/currency";
import type { CountryIso2 } from "@/shared-kernel/domain/value-objects/country-iso2";
import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Name } from "@/shared-kernel/domain/value-objects/name";

export type ProviderCountryModel = {
  readonly iso3: CountryIso3;
  readonly iso2: CountryIso2;
  readonly name: Name;
  readonly currency: Currency | null;
  readonly region: string;
  readonly isAggregate: boolean;
};
