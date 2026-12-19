import { pgEnum } from "drizzle-orm/pg-core";
import { CATEGORIES } from "../../../domain/indicators/constants/category";

export const categoryEnum = pgEnum("macro_category", CATEGORIES);
