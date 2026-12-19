import { date, text, timestamp, unique } from "drizzle-orm/pg-core";
import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";
import { entity } from "@/platform/persistence/configurations/entity.schema";
import { providerEnum } from "../../enumerations/provider.enum";
import { macroSchema } from "../../configurations/macro.schema";

export const releaseEventsTable = macroSchema.table(
  "release_events",
  {
    ...entity,
    provider: providerEnum().notNull(),
    releaseId: text().notNull(),
    releaseName: text().notNull(),
    scheduledDate: date().$type<PeriodDate>().notNull(),
    publishedAt: timestamp({ withTimezone: true }),
  },
  (t) => [unique().on(t.provider, t.releaseId, t.scheduledDate)],
);

export type SelectReleaseEventsTable = typeof releaseEventsTable.$inferSelect;
