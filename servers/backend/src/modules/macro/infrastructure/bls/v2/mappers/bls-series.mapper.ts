import { parseProviderNumber } from "@/platform/fetching/provider-http-client";
import { createPoint, type Point } from "../../../../domain/shared/value-objects/point";
import type { blsSeriesResponseSchema } from "../dtos/response/bls-series.response";

type Row = NonNullable<
  ReturnType<typeof blsSeriesResponseSchema.parse>["Results"]
>["series"][number]["data"][number];

export function toMonthlyPoints({ year, period, value }: Row): Point[] {
  const [, month] = /^M(0[1-9]|1[0-2])$/.exec(period) ?? [];
  const number = value.trim() === "-" ? undefined : parseProviderNumber(value.replaceAll(",", ""));

  return month && number !== undefined ? [createPoint(`${year}-${month}-01`, number)] : [];
}
