import type { Range } from "../../../../domain/shared/value-objects/condition";
import type { ReadingResponse } from "./reading.response";

export type ConditionResponse = Range & { reading: ReadingResponse };
