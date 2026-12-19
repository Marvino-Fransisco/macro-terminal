import { pgEnum } from "drizzle-orm/pg-core";
import { ADJUSTMENTS } from "../../../domain/shared/constants/seasonal-adjustment";

export const seasonalAdjustmentEnum = pgEnum("macro_adjustment", ADJUSTMENTS);
