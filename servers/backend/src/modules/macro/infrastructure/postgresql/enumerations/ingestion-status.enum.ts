import { macroSchema } from "../configurations/macro.schema";
import { INGESTION_STATUSES } from "../../../domain/shared/constants/ingestion-status";

export const ingestionStatusEnum = macroSchema.enum("ingestion_status", INGESTION_STATUSES);
