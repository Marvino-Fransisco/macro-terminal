import type { Frequency } from "../../shared/value-objects/frequency";
import type { Point } from "../../shared/value-objects/point";

export interface FeatureDefinition {
  code: string;
  inputs: string[];
  frequencies?: Record<string, Frequency>;
  compute: (inputs: Record<string, Point[]>) => Point[];
}
