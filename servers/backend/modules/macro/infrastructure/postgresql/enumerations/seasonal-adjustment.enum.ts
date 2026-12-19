import { pgEnum } from "drizzle-orm/pg-core";
import { ADJUSTMENTS } from "../../../domain/shared/enumerations/seasonal-adjustment";

export const seasonalAdjustmentEnum = pgEnum("macro_adjustment", ADJUSTMENTS);
