import { timestamp, uuid } from "drizzle-orm/pg-core";
import { countriesTable } from "../countries/configurations/country.schema";
import { macroSchema } from "./macro.schema";

export const featureJobsTable = macroSchema.table("feature_jobs", {
  countryId: uuid()
    .primaryKey()
    .references(() => countriesTable.id),
  requestedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

export type SelectFeatureJobsTable = typeof featureJobsTable.$inferSelect;
