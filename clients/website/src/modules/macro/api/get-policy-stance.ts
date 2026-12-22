import { apiRequest } from "@/modules/backend";
import type { PolicyStance } from "./types";

export const getPolicyStance = () => apiRequest<PolicyStance>("/macro/policy-stance");
