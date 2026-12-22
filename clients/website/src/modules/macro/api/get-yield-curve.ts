import { request } from "./client";
import type { YieldCurve } from "./types";

export const getYieldCurve = () => request<YieldCurve>("/yield-curve");
