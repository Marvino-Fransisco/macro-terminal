import { parseProviderNumber } from "@/platform/fetching/provider-http-client";
import { ISO_DATE_LENGTH, ISO_MONTH_LENGTH } from "../../../../domain/shared/constants/time";
import { createPoint, type Point } from "../../../../domain/shared/value-objects/point";
import { MISSING_VALUE, MONTH_START, TIME_DIMENSION } from "../../constants/bis";
import type { BisDataResponse } from "../dtos/response/bis-data.response";

export function toPoints({ data: { dataSets, structure } }: BisDataResponse): Point[] {
  const periods =
    structure.dimensions.observation.find(({ id }) => id === TIME_DIMENSION)?.values ?? [];

  return dataSets
    .flatMap(({ series }) => Object.values(series))
    .flatMap(({ observations }) => Object.entries(observations))
    .flatMap(([index, [raw]]) => {
      const period = periods[Number(index)]?.id;
      const value = raw === MISSING_VALUE ? undefined : parseProviderNumber(raw);

      if (!period || value === undefined) {
        return [];
      }

      const date = period.length === ISO_MONTH_LENGTH ? period + MONTH_START : period;

      return date.length === ISO_DATE_LENGTH ? [createPoint(date, value)] : [];
    })
    .sort((a, b) => a.periodDate.localeCompare(b.periodDate));
}
