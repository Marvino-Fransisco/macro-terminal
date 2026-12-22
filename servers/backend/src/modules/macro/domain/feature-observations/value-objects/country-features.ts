import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { Frequency } from "../../shared/enumerations/frequency";
import type { Point } from "../../shared/value-objects/point";
import {
  COMMON_FEATURES,
  GDP_POTENTIAL,
  GDP_REAL,
  MONTHLY_FEATURES,
  NET_LIQUIDITY,
  OUTPUT_GAP,
  QUARTERLY_FEATURES,
  TRANSFORM_MARK,
} from "../constants/feature-names";
import { FeatureError } from "../errors/feature.error";
import type { FeatureObservationInput } from "../feature-observation.entity";
import { usdBillions } from "./composites";
import { createFeatureCode } from "./feature-code";
import type { FeatureDefinition } from "./feature-definition";
import { FEATURE_DEFINITIONS } from "../constants/feature-definitions";
import { transform } from "./transforms";

export type FeatureHistory = {
  readonly series: { readonly id: string; readonly frequency: Frequency; readonly unit: string };
  readonly indicator: { readonly code: string };
  readonly observations: readonly Point[];
};

type Input = {
  readonly points: Point[];
  readonly sources: readonly string[];
  readonly frequency?: Frequency;
  readonly unit?: string;
};

function featureNames(frequency: Frequency): readonly string[] {
  if (frequency === "monthly") {
    return [...COMMON_FEATURES, ...MONTHLY_FEATURES];
  }

  return frequency === "quarterly" ? [...COMMON_FEATURES, ...QUARTERLY_FEATURES] : COMMON_FEATURES;
}

function canCompute(definition: FeatureDefinition, inputs: ReadonlyMap<string, Input>): boolean {
  return (
    !inputs.has(definition.code) &&
    definition.inputs.every((code) => inputs.has(code)) &&
    Object.entries(definition.frequencies ?? {}).every(
      ([code, frequency]) => inputs.get(code)?.frequency === frequency,
    )
  );
}

function computeDefinition(
  definition: FeatureDefinition,
  inputs: ReadonlyMap<string, Input>,
): Input {
  if (
    definition.code === OUTPUT_GAP &&
    inputs.get(GDP_REAL)?.unit !== inputs.get(GDP_POTENTIAL)?.unit
  ) {
    throw new ErrorException(FeatureError.mismatchedOutputGap);
  }

  const used = definition.inputs.map((code) => ({ code, input: inputs.get(code)! }));

  const points = Object.fromEntries(
    used.map(({ code, input }) => [
      code,
      definition.code === NET_LIQUIDITY
        ? usdBillions(input.points, input.unit ?? "")
        : input.points,
    ]),
  );

  return {
    points: definition.compute(points),
    sources: [...new Set(used.flatMap(({ input }) => input.sources))].sort(),
  };
}

export function computeCountryFeatures(
  countryId: string,
  histories: readonly FeatureHistory[],
  now: Date,
): FeatureObservationInput[] {
  const inputs = new Map<string, Input>();

  const toFeatures = (code: string, { points, sources }: Input): FeatureObservationInput[] =>
    points.map(({ periodDate, value }) => ({
      periodDate,
      value,
      countryId,
      featureCode: createFeatureCode(code),
      sourceSeriesIds: [...sources],
      computedAt: now,
    }));

  const result = histories.flatMap(({ series, indicator, observations }) => {
    const sources = [series.id];

    inputs.set(indicator.code, {
      points: [...observations],
      sources,
      frequency: series.frequency,
      unit: series.unit,
    });

    return featureNames(series.frequency).flatMap((name) => {
      const code = `${indicator.code}:${name}`;
      const feature = { points: transform(observations, series.frequency, name), sources };

      inputs.set(code, feature);

      return toFeatures(code, feature);
    });
  });

  for (const definition of FEATURE_DEFINITIONS) {
    if (canCompute(definition, inputs)) {
      const feature = computeDefinition(definition, inputs);

      inputs.set(definition.code, feature);
      result.push(...toFeatures(definition.code, feature));
    }
  }

  return result;
}

export function sourceIndicators(code: string): string[] {
  const [base] = code.split(TRANSFORM_MARK);
  const inputs = FEATURE_DEFINITIONS.filter((definition) => definition.code === base);

  return inputs.length === 0
    ? [base ?? code]
    : [...new Set(inputs.flatMap((definition) => definition.inputs.flatMap(sourceIndicators)))];
}

export const isDerivedFeature = (code: string) => code.includes(":") || isCompositeFeature(code);

export const isCompositeFeature = (code: string) =>
  FEATURE_DEFINITIONS.some((definition) => definition.code === code);
