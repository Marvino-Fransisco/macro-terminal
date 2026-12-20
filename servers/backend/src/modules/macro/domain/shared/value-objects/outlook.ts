import { isWithin, type Range } from "./condition";

export type OutlookBranch = Range & {
  readonly kind: "base" | "up" | "down";
  readonly outcome: string;
};

export type Outlook = {
  readonly code: string;
  readonly name: string;
  readonly lean: "up" | "down" | "flat";
  readonly reason: string;
  readonly branches: readonly OutlookBranch[];
};

export const currentBranch = (outlook: Outlook, value: number): OutlookBranch | undefined =>
  outlook.branches.find((branch) => isWithin(value, branch));
