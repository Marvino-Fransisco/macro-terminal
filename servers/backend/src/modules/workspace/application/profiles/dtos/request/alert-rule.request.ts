export type AlertRuleRequest = {
  readonly target: string;
  readonly direction: string;
  readonly threshold: number;
  readonly note?: string | null | undefined;
};
