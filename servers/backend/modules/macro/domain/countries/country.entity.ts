import type { Entity } from "@/shared-kernel/domain/entities/base-entity";
import type { Name } from "@/shared-kernel/domain/value-objects/name";
import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { CountryIso2 } from "@/shared-kernel/domain/value-objects/country-iso2";
import type { Currency } from "@/shared-kernel/domain/value-objects/currency";

export type Country = Entity & {
  iso3: CountryIso3;
  iso2: CountryIso2;
  name: Name;
  currency: Currency | null;
  region: string;
  isAggregate: boolean;
}

export type CountryInput = Omit<Country, keyof Entity>;
