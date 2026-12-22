import type {
  GaugeResult,
  Histories,
} from "../../../domain/feature-observations/value-objects/gauge";
import { toPoint, type Point } from "../../../domain/shared/value-objects/point";
import type { GaugeResponse } from "../dtos/response/gauge.response";
import type { LatestPointModel } from "../dtos/result/latest-point.model";

export function toHistories(points: readonly LatestPointModel[]): Histories {
  const histories = new Map<string, Point[]>();

  for (const point of points) {
    const history = histories.get(point.code) ?? [];

    history.push(toPoint(point));
    histories.set(point.code, history);
  }

  return histories;
}

export const toGaugeResponse = ({ score, band, readings }: GaugeResult): GaugeResponse => ({
  score,
  band,
  parts: readings.map(({ part, point, vote, reason }) => ({
    key: part.key,
    name: part.name,
    code: part.code,
    unit: part.unit,
    decimals: part.decimals,
    weight: part.weight,
    point,
    vote,
    reason,
  })),
});
