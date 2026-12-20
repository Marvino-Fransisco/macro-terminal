import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { ScenarioError } from "../errors/scenario.error";

export type Metric = {
  readonly code: string;
  readonly name: string;
  readonly unit: string;
  readonly decimals: number;
};

export function findMetric(metrics: readonly Metric[], code: string): Metric {
  const metric = metrics.find((item) => item.code === code);

  if (!metric) {
    throw new ErrorException(ScenarioError.metricNotFound).with({ metric: code });
  }

  return metric;
}
