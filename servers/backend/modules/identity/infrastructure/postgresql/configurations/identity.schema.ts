import { snakeCase } from "drizzle-orm/pg-core";

export const identitySchema = snakeCase.schema("identity");
