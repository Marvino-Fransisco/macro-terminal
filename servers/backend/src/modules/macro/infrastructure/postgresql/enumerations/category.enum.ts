import { macroSchema } from "../configurations/macro.schema";
import { CATEGORIES } from "../../../domain/indicators/enumerations/category";

export const categoryEnum = macroSchema.enum("macro_category", CATEGORIES);
