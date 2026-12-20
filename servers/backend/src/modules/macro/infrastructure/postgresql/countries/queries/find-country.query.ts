import { eq } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Country } from "../../../../domain/countries/country.entity";
import { countriesTable } from "../../countries/configurations/country.schema";

export function createFindCountryQuery(db: Database): Query<CountryIso3, Country | undefined> {
  return {
    async executeAsync(code) {
      const [country] = await getConnection(db)
        .select()
        .from(countriesTable)
        .where(eq(countriesTable.iso3, code));

      return country;
    },
  };
}
