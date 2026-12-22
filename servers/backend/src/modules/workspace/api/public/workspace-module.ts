import type { GetProfileRequest } from "../../application/profiles/dtos/request/get-profile.request";
import type { SaveProfileRequest } from "../../application/profiles/dtos/request/save-profile.request";
import type { ProfileResponse } from "../../application/profiles/dtos/response/profile.response";
import type { CloseTradeRequest } from "../../application/trades/dtos/request/close-trade.request";
import type { DeleteTradeRequest } from "../../application/trades/dtos/request/delete-trade.request";
import type { ListTradesRequest } from "../../application/trades/dtos/request/list-trades.request";
import type { OpenTradeRequest } from "../../application/trades/dtos/request/open-trade.request";
import type { OpenTradeResponse } from "../../application/trades/dtos/response/open-trade.response";
import type { TradeResponse } from "../../application/trades/dtos/response/trade.response";

export interface WorkspaceModule {
  getProfileAsync(request: GetProfileRequest, signal?: AbortSignal): Promise<ProfileResponse>;
  saveProfileAsync(request: SaveProfileRequest, signal?: AbortSignal): Promise<ProfileResponse>;
  listTradesAsync(request: ListTradesRequest, signal?: AbortSignal): Promise<TradeResponse[]>;
  openTradeAsync(request: OpenTradeRequest, signal?: AbortSignal): Promise<OpenTradeResponse>;
  closeTradeAsync(request: CloseTradeRequest, signal?: AbortSignal): Promise<void>;
  deleteTradeAsync(request: DeleteTradeRequest, signal?: AbortSignal): Promise<void>;
}
