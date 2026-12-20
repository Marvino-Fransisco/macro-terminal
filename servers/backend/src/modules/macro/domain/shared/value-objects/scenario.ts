import type { Thesis } from "./thesis";

export type Scenario = {
  readonly code: string;
  readonly name: string;
  readonly priceCodes: readonly string[];
  readonly theses: readonly Thesis[];
};
