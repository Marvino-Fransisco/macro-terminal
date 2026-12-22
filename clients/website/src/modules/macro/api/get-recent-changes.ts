import { apiRequest } from "@/modules/backend";
import type { RecentChange } from "./types";

export const getRecentChanges = (days: number) =>
  apiRequest<RecentChange[]>(`/macro/recent-changes?${new URLSearchParams({ days: String(days) }).toString()}`);
