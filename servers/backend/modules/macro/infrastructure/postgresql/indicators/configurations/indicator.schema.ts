import { text, varchar } from "drizzle-orm/pg-core";
import type { IndicatorCode } from "../../../../domain/indicators/value-objects/indicator-code";
import { NAME_MAX_LENGTH } from "@/shared-kernel/domain/constants/name";
import type { Name } from "@/shared-kernel/domain/value-objects/name";
import { categoryEnum } from "../../enumerations/category.enum";
import { frequencyEnum } from "../../enumerations/frequency.enum";
import { seasonalAdjustmentEnum } from "../../enumerations/seasonal-adjustment.enum";
import { entity } from "@/platform/persistence/configurations/entity.schema";
import { macroSchema } from "../../configurations/macro.schema";

export const indicatorsTable = macroSchema.table("indicators", {
  ...entity,
  code: text().$type<IndicatorCode>().notNull().unique(),
  name: varchar({ length: NAME_MAX_LENGTH }).$type<Name>().notNull(),
  category: categoryEnum().notNull(),
  unit: text().notNull(),
  frequency: frequencyEnum().notNull(),
  seasonalAdjustment: seasonalAdjustmentEnum().notNull(),
  description: text().notNull(),
});

export type SelectIndicatorsTable = typeof indicatorsTable.$inferSelect;
