import { sql } from "drizzle-orm";
import { check, date, doublePrecision, index, primaryKey, uuid } from "drizzle-orm/pg-core";
import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";
import { entity } from "@/platform/persistence/configurations/entity.schema";
import { seriesTable } from "../../series/configurations/series.schema";
import { macroSchema } from "../../configurations/macro.schema";

export const observationsTable = macroSchema.table(
  "observations",
  {
    ...entity,
    id: uuid().notNull().defaultRandom().unique(),
    seriesId: uuid()
      .notNull()
      .references(() => seriesTable.id),
    periodDate: date().$type<PeriodDate>().notNull(),
    value: doublePrecision().notNull(),
    realtimeStart: date().$type<PeriodDate>().notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.seriesId, t.periodDate, t.realtimeStart] }),
    index("observations_latest_idx").on(t.seriesId, t.periodDate.desc(), t.realtimeStart.desc()),
    check(
      "ck_observations_finite_value",
      sql`${t.value} > '-Infinity'::float8 AND ${t.value} < 'Infinity'::float8`,
    ),
  ],
);

export type SelectObservationsTable = typeof observationsTable.$inferSelect;
