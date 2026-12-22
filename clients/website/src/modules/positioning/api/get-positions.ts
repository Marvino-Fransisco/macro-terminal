import { apiRequest } from "@/modules/backend";
import type { Position } from "./types";

export const getPositions = () => apiRequest<Position[]>("/positioning");
