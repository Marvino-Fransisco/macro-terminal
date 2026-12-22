import {
  BIS_EURO_AREA,
  EURO_AREA_ISO2,
  type GlobalCatalogEntry,
} from "../constants/global-catalog";

export function globalSeriesId(
  { areas, toSeriesId }: Pick<GlobalCatalogEntry, "areas" | "toSeriesId">,
  iso2: string,
): string | undefined {
  const area = iso2 === EURO_AREA_ISO2 ? BIS_EURO_AREA : iso2;

  return areas.has(area) ? toSeriesId(area) : undefined;
}
