import { macroSchema } from "../configurations/macro.schema";
import { ADJUSTMENTS } from "../../../domain/shared/enumerations/seasonal-adjustment";

export const seasonalAdjustmentEnum = macroSchema.enum("macro_adjustment", ADJUSTMENTS);
