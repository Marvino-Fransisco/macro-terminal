import type { ProviderSeriesMetadataModel } from "../../../../application/common/dtos/params/provider-series-metadata.model";
import { FRED_ADJUSTMENTS, FRED_FREQUENCIES } from "../../constants/fred";
import type { fredSeriesReleaseResponseSchema } from "../dtos/response/fred-series-release.response";
import type { fredSeriesResponseSchema } from "../dtos/response/fred-series.response";

type Series = ReturnType<typeof fredSeriesResponseSchema.parse>["seriess"][number];
type Release = ReturnType<typeof fredSeriesReleaseResponseSchema.parse>["releases"][number];

export function toProviderSeriesMetadata(
  series: Series,
  release: Release | undefined,
): ProviderSeriesMetadataModel {
  const updated = new Date(series.last_updated);

  return {
    id: series.id,
    title: series.title,
    unit: series.units,
    frequency: FRED_FREQUENCIES.get(series.frequency_short) ?? "irregular",
    seasonalAdjustment: FRED_ADJUSTMENTS.get(series.seasonal_adjustment_short) ?? "unknown",
    notes: series.notes ?? "",
    lastUpdated: Number.isFinite(updated.getTime()) ? updated : null,
    releaseId: release ? String(release.id) : null,
  };
}
