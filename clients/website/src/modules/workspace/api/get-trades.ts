import { apiRequest } from "@/modules/backend";
import type { Trade } from "./types";

export const getTrades = () => apiRequest<Trade[]>("/workspace/trades");
