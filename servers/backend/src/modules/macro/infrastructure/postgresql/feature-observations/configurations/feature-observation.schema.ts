import {
  date,
  doublePrecision,
  jsonb,
  primaryKey,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import type { FeatureCode } from "../../../../domain/feature-observations/value-objects/feature-code";
import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";
import { countriesTable } from "../../countries/configurations/country.schema";
import { entity } from "@/platform/persistence/configurations/entity.schema";
import { macroSchema } from "../../configurations/macro.schema";

export const featureObservationsTable = macroSchema.table(
  "feature_observations",
  {
    ...entity,
    id: uuid().notNull().defaultRandom().unique(),
    countryId: uuid()
      .notNull()
      .references(() => countriesTable.id),
    featureCode: text().$type<FeatureCode>().notNull(),
    periodDate: date().$type<PeriodDate>().notNull(),
    value: doublePrecision().notNull(),
    sourceSeriesIds: jsonb().$type<string[]>().notNull(),
    computedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.countryId, t.featureCode, t.periodDate] })],
);

export type SelectFeatureObservationsTable = typeof featureObservationsTable.$inferSelect;
