import { asc } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { Country } from "../../../../domain/countries/country.entity";
import { countriesTable } from "../../countries/configurations/country.schema";

export function createListCountriesQuery(db: Database): Query<void, Country[]> {
  return {
    async executeAsync() {
      return getConnection(db).select().from(countriesTable).orderBy(asc(countriesTable.name));
    },
  };
}
