import { macroSchema } from "../configurations/macro.schema";
import { FREQUENCIES } from "../../../domain/shared/enumerations/frequency";

export const frequencyEnum = macroSchema.enum("macro_frequency", FREQUENCIES);
