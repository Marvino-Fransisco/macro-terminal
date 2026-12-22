import type { AlertRuleRequest } from "./alert-rule.request";
import type { DashboardPinRequest } from "./dashboard-pin.request";

export type SaveProfileRequest = {
  readonly ownerId: string;
  readonly watchlist: readonly string[];
  readonly pins: readonly DashboardPinRequest[];
  readonly alerts: readonly AlertRuleRequest[];
  readonly hiddenSources: readonly string[];
  readonly followedKeywords: readonly string[];
  readonly mutedKeywords: readonly string[];
};
