import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { AttributionResponse } from "./attribution.response";
import type { MarketResponse } from "./market.response";
import type { OutlookResponse } from "./outlook.response";
import type { RefreshStatusResponse } from "./refresh-status.response";
import type { SignalResponse } from "./signal.response";

export type TerminalResponse = {
  country: CountryIso3;
  signals: SignalResponse[];
  outlooks: OutlookResponse[];
  outlooksReviewedOn: string;
  markets: MarketResponse[];
  refresh: RefreshStatusResponse;
  attributions: AttributionResponse[];
};
