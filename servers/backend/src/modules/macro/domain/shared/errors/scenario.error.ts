import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const ScenarioError = {
  countryNotFound: defineError(
    "NotFound",
    "Macro.Scenario.CountryNotFound",
    "The country has no data yet.",
  ),
  metricNotFound: defineError(
    "NotFound",
    "Macro.Scenario.MetricNotFound",
    "The metric does not exist.",
  ),
};
