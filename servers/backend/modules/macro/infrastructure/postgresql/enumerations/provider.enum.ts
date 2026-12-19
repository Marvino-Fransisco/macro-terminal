import { pgEnum } from "drizzle-orm/pg-core";
import { PROVIDERS } from "../../../domain/shared/enumerations/provider";

export const providerEnum = pgEnum("macro_provider", PROVIDERS);
