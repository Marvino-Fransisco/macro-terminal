import type { Frequency } from "../../shared/enumerations/frequency";
import type { Point } from "../../shared/value-objects/point";

export type FeatureDefinition = {
  readonly code: string;
  readonly inputs: readonly string[];
  readonly frequencies?: Readonly<Record<string, Frequency>>;
  readonly compute: (inputs: Record<string, Point[]>) => Point[];
};
