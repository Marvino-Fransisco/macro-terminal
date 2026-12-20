import { COUNTRY_ISO3_LENGTH } from "@/shared-kernel/domain/constants/country";
import { CURRENCY_LENGTH } from "@/shared-kernel/domain/constants/currency";
import { boolean, char, text, varchar } from "drizzle-orm/pg-core";
import { NAME_MAX_LENGTH } from "@/shared-kernel/domain/constants/name";
import type { CountryIso2 } from "@/shared-kernel/domain/value-objects/country-iso2";
import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Currency } from "@/shared-kernel/domain/enumerations/currency";
import type { Name } from "@/shared-kernel/domain/value-objects/name";
import { entity } from "@/platform/persistence/configurations/entity.schema";
import { macroSchema } from "../../configurations/macro.schema";

export const countriesTable = macroSchema.table("countries", {
  ...entity,
  iso3: char({ length: COUNTRY_ISO3_LENGTH }).$type<CountryIso3>().notNull().unique(),
  iso2: text().$type<CountryIso2>().notNull(),
  name: varchar({ length: NAME_MAX_LENGTH }).$type<Name>().notNull(),
  currency: char({ length: CURRENCY_LENGTH }).$type<Currency>(),
  region: text().notNull(),
  isAggregate: boolean().notNull().default(false),
});

export type SelectCountriesTable = typeof countriesTable.$inferSelect;
