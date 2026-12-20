import { FALLBACK_PRIORITY, PREFERRED_PRIORITY } from "../../shared/constants/priorities";
import type { SeriesSource } from "../value-objects/series-source";
import { BLS_CATALOG } from "./bls-catalog";
import { BLS_PROVIDER, US_PROVIDER } from "./catalog-providers";
import { US_CATALOG } from "./us-catalog";

export const FRED_SOURCE: SeriesSource = {
  provider: US_PROVIDER,
  priority: PREFERRED_PRIORITY,
  entries: US_CATALOG.map(({ code, fredId }) => ({ code, providerSeriesId: fredId })),
};
export const BLS_SOURCE: SeriesSource = {
  provider: BLS_PROVIDER,
  priority: FALLBACK_PRIORITY,
  entries: BLS_CATALOG.map(({ code, blsId }) => ({ code, providerSeriesId: blsId })),
};
