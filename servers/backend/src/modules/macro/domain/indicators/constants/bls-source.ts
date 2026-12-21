import { FALLBACK_PRIORITY } from "../../shared/constants/priorities";
import type { SeriesSource } from "../value-objects/series-source";
import { BLS_CATALOG } from "./bls-catalog";
import { BLS_PROVIDER } from "./bls-provider";

export const BLS_SOURCE: SeriesSource = {
  provider: BLS_PROVIDER,
  priority: FALLBACK_PRIORITY,
  entries: BLS_CATALOG.map(({ code, blsId }) => ({ code, providerSeriesId: blsId })),
};
