import { request } from "./client";
import type { IndicatorGroup } from "./types";

export const getIndicators = () => request<IndicatorGroup[]>("/indicators");
