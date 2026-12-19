import { pgEnum } from "drizzle-orm/pg-core";
import { FREQUENCIES } from "../../../domain/shared/enumerations/frequency";

export const frequencyEnum = pgEnum("macro_frequency", FREQUENCIES);
