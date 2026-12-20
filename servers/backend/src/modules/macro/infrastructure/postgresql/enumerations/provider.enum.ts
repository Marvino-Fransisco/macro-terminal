import { macroSchema } from "../configurations/macro.schema";
import { PROVIDERS } from "../../../domain/shared/enumerations/provider";

export const providerEnum = macroSchema.enum("macro_provider", PROVIDERS);
