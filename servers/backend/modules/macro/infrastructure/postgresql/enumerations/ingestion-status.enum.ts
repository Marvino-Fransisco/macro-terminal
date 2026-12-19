import { pgEnum } from "drizzle-orm/pg-core";
import { INGESTION_STATUSES } from "../../../domain/shared/constants/ingestion-status";

export const ingestionStatusEnum = pgEnum("ingestion_status", INGESTION_STATUSES);
