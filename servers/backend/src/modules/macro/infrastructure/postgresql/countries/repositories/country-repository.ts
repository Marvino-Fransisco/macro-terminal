import { sql } from "drizzle-orm";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { CountryRepository } from "../../../../domain/countries/country-repository";
import { countriesTable } from "../configurations/country.schema";

export function createCountryRepository(db: Database): CountryRepository {
  return {
    async saveAsync(countries) {
      if (countries.length === 0) {
        return;
      }

      await getConnection(db)
        .insert(countriesTable)
        .values([...countries])
        .onConflictDoUpdate({
          target: countriesTable.iso3,
          set: {
            iso2: sql`excluded.iso2`,
            name: sql`excluded.name`,
            currency: sql`excluded.currency`,
            region: sql`excluded.region`,
            isAggregate: sql`excluded.is_aggregate`,
            updatedAt: sql`excluded.updated_at`,
          },
        });
    },
  };
}
