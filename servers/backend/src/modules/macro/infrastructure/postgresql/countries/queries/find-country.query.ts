import type { FindCountryCriteria } from "../../../../application/common/dtos/query/find-country.criteria";
import { eq } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { Country } from "../../../../domain/countries/country.entity";
import { countriesTable } from "../../countries/configurations/country.schema";

export function createFindCountryQuery(
  db: Database,
): Query<FindCountryCriteria, Country | undefined> {
  return {
    async executeAsync({ iso3 }) {
      const [country] = await getConnection(db)
        .select()
        .from(countriesTable)
        .where(eq(countriesTable.iso3, iso3));

      return country;
    },
  };
}
