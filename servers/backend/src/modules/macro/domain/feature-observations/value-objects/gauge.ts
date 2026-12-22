import { daysBefore, type PeriodDate } from "../../shared/value-objects/period-date";
import type { Point } from "../../shared/value-objects/point";
import { currentBand, type SignalBand } from "../../shared/value-objects/signal";
import { MAX_READING_AGE_DAYS, MIN_GAUGE_WEIGHT } from "../constants/gauge-parameters";
import { PERCENT } from "../constants/feature-parameters";
import { asOf, sortedPoints } from "./alignment";
import { mean } from "./rolling";

export type GaugeMeasure =
  | { readonly kind: "level" }
  | { readonly kind: "change"; readonly days: number }
  | { readonly kind: "trend"; readonly observations: number }
  | { readonly kind: "gap"; readonly from: string }
  | { readonly kind: "drawdown"; readonly days: number };

export type GaugePart = {
  readonly key: string;
  readonly name: string;
  readonly code: string;
  readonly measure: GaugeMeasure;
  readonly unit: string;
  readonly decimals: number;
  readonly weight: number;
  readonly high: number;
  readonly low: number;
  readonly highVote: 1 | -1;
  readonly reasons: { readonly high: string; readonly middle: string; readonly low: string };
};

export type Gauge = { readonly parts: readonly GaugePart[]; readonly bands: readonly SignalBand[] };
export type Histories = ReadonlyMap<string, readonly Point[]>;

export type GaugeReading = {
  readonly part: GaugePart;
  readonly point: Point | null;
  readonly vote: number | null;
  readonly reason: string | null;
};

export type GaugeResult = {
  readonly score: number | null;
  readonly band: SignalBand | null;
  readonly readings: readonly GaugeReading[];
};

function measurePart({ code, measure }: GaugePart, histories: Histories): Point | undefined {
  const points = sortedPoints(histories.get(code) ?? []);
  const latest = points.at(-1);

  if (!latest || measure.kind === "level") {
    return latest;
  }

  if (measure.kind === "trend") {
    const window = points.slice(-measure.observations).map(({ value }) => value);

    return window.length < measure.observations
      ? undefined
      : { ...latest, value: PERCENT * (latest.value / mean(window) - 1) };
  }

  if (measure.kind === "drawdown") {
    const start = daysBefore(latest.periodDate, measure.days);
    const peak = Math.max(...points.filter((p) => p.periodDate >= start).map((p) => p.value));

    return { ...latest, value: PERCENT * (latest.value / peak - 1) };
  }

  const reference =
    measure.kind === "gap"
      ? asOf(sortedPoints(histories.get(measure.from) ?? []), latest.periodDate)
      : asOf(points, daysBefore(latest.periodDate, measure.days));

  return reference && { ...latest, value: latest.value - reference.value };
}

function readPart(part: GaugePart, histories: Histories, today: PeriodDate): GaugeReading {
  const point = measurePart(part, histories);

  if (!point || point.periodDate < daysBefore(today, MAX_READING_AGE_DAYS)) {
    return { part, point: null, vote: null, reason: null };
  }

  if (point.value >= part.high) {
    return { part, point, vote: part.highVote, reason: part.reasons.high };
  }

  return point.value < part.low
    ? { part, point, vote: -part.highVote, reason: part.reasons.low }
    : { part, point, vote: 0, reason: part.reasons.middle };
}

export function readGauge(
  { parts, bands }: Gauge,
  histories: Histories,
  today: PeriodDate,
): GaugeResult {
  const readings = parts.map((part) => readPart(part, histories, today));
  const known = readings.filter(({ vote }) => vote !== null);
  const total = parts.reduce((sum, { weight }) => sum + weight, 0);
  const covered = known.reduce((sum, { part }) => sum + part.weight, 0);

  if (total === 0 || covered / total < MIN_GAUGE_WEIGHT) {
    return { score: null, band: null, readings };
  }

  const votes = known.reduce((sum, { part, vote }) => sum + part.weight * (vote ?? 0), 0);
  const score = Math.round((PERCENT * votes) / covered);

  return { score, band: currentBand(bands, score) ?? null, readings };
}
