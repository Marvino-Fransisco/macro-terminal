import { sql } from "drizzle-orm";
import { boolean, check, index, integer, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";
import type { Priority } from "../../../../domain/series/value-objects/priority";
import { countriesTable } from "../../countries/configurations/country.schema";
import { frequencyEnum } from "../../enumerations/frequency.enum";
import { providerEnum } from "../../enumerations/provider.enum";
import { seasonalAdjustmentEnum } from "../../enumerations/seasonal-adjustment.enum";
import { entity } from "@/platform/persistence/configurations/entity.schema";
import { indicatorsTable } from "../../indicators/configurations/indicator.schema";
import { macroSchema } from "../../configurations/macro.schema";

export const seriesTable = macroSchema.table(
  "series",
  {
    ...entity,
    indicatorId: uuid()
      .notNull()
      .references(() => indicatorsTable.id),
    countryId: uuid()
      .notNull()
      .references(() => countriesTable.id),
    provider: providerEnum().notNull(),
    providerSeriesId: text().notNull(),
    priority: integer()
      .$type<Priority>()
      .notNull()
      .default(1 as Priority),
    frequency: frequencyEnum().notNull(),
    unit: text().notNull(),
    seasonalAdjustment: seasonalAdjustmentEnum().notNull(),
    redistributable: boolean().notNull().default(false),
    isActive: boolean().notNull().default(true),
    lastPolledAt: timestamp({ withTimezone: true }),
    nextPollAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    providerLastUpdatedAt: timestamp({ withTimezone: true }),
    providerReleaseId: text(),
    methodology: text().notNull().default(""),
  },
  (t) => [
    unique().on(t.provider, t.providerSeriesId),
    unique().on(t.indicatorId, t.countryId, t.provider),
    index("series_due_idx").on(t.isActive, t.nextPollAt),
    check("ck_series_positive_priority", sql`${t.priority} > 0`),
  ],
);

export type SelectSeriesTable = typeof seriesTable.$inferSelect;
