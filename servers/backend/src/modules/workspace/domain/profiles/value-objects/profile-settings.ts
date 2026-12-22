import type { AlertRule } from "./alert-rule";
import type { DashboardPin } from "./dashboard-pin";

export type ProfileSettings = {
  readonly watchlist: readonly string[];
  readonly pins: readonly DashboardPin[];
  readonly alerts: readonly AlertRule[];
  readonly hiddenSources: readonly string[];
  readonly followedKeywords: readonly string[];
  readonly mutedKeywords: readonly string[];
};

export type ProfileDraft = Omit<ProfileSettings, "pins" | "alerts"> & {
  readonly pins: readonly { readonly kind: string; readonly reference: string }[];
  readonly alerts: readonly {
    readonly target: string;
    readonly direction: string;
    readonly threshold: number;
    readonly note?: string | null | undefined;
  }[];
};
