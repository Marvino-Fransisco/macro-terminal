import { PREFERRED_PRIORITY } from "../../shared/constants/priorities";
import type { SeriesSource } from "../value-objects/series-source";
import { US_CATALOG } from "./us-catalog";
import { US_PROVIDER } from "./us-provider";

export const FRED_SOURCE: SeriesSource = {
  provider: US_PROVIDER,
  priority: PREFERRED_PRIORITY,
  entries: US_CATALOG.map(({ code, fredId }) => ({ code, providerSeriesId: fredId })),
};
