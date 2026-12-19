import type { BaseEntity } from "@/shared-kernel/domain/entities/base-entity";
import type { Name } from "@/shared-kernel/domain/value-objects/name";
import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { CountryIso2 } from "@/shared-kernel/domain/value-objects/country-iso2";
import type { Currency } from "@/shared-kernel/domain/enumerations/currency";

export type Country = BaseEntity & {
  readonly iso3: CountryIso3;
  readonly iso2: CountryIso2;
  readonly name: Name;
  readonly currency: Currency | null;
  readonly region: string;
  readonly isAggregate: boolean;
};

export type CountryInput = Omit<Country, keyof BaseEntity>;

export function createCountry(id: string, input: CountryInput, now: Date): Country {
  return { ...input, id, createdAt: now, updatedAt: now, deletedAt: null };
}
