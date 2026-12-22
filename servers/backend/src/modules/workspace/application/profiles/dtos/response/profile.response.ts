import type { AlertRule } from "../../../../domain/profiles/value-objects/alert-rule";
import type { DashboardPin } from "../../../../domain/profiles/value-objects/dashboard-pin";

export type ProfileResponse = {
  readonly watchlist: readonly string[];
  readonly pins: readonly DashboardPin[];
  readonly alerts: readonly AlertRule[];
  readonly hiddenSources: readonly string[];
  readonly followedKeywords: readonly string[];
  readonly mutedKeywords: readonly string[];
};
