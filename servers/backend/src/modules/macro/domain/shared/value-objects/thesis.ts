import type { Condition } from "./condition";

export type Antithesis = {
  readonly trigger: string;
  readonly outcome: string;
  readonly conditions: readonly Condition[];
};

export type Thesis = {
  readonly title: string;
  readonly driverCodes: readonly string[];
  readonly claim: string;
  readonly conditions: readonly Condition[];
  readonly antitheses: readonly Antithesis[];
  readonly watch: string;
  readonly analog: string;
};
