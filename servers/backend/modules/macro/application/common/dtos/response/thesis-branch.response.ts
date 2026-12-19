import type { ConditionState } from "../../../../domain/shared/enumerations/condition-state";
import type { ConditionResponse } from "./condition.response";

export type ThesisBranchResponse = { state: ConditionState; conditions: ConditionResponse[] };
