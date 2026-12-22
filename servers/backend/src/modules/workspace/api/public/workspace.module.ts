import type { createSaveProfileHandler } from "../../application/profiles/commands/save-profile.handler";
import type { createGetProfileHandler } from "../../application/profiles/queries/get-profile.handler";
import type { createCloseTradeHandler } from "../../application/trades/commands/close-trade.handler";
import type { createDeleteTradeHandler } from "../../application/trades/commands/delete-trade.handler";
import type { createOpenTradeHandler } from "../../application/trades/commands/open-trade.handler";
import type { createListTradesHandler } from "../../application/trades/queries/list-trades.handler";
import type { WorkspaceModule } from "./workspace-module";

export function createWorkspaceModule(handlers: {
  readonly getProfile: ReturnType<typeof createGetProfileHandler>;
  readonly saveProfile: ReturnType<typeof createSaveProfileHandler>;
  readonly listTrades: ReturnType<typeof createListTradesHandler>;
  readonly openTrade: ReturnType<typeof createOpenTradeHandler>;
  readonly closeTrade: ReturnType<typeof createCloseTradeHandler>;
  readonly deleteTrade: ReturnType<typeof createDeleteTradeHandler>;
}): WorkspaceModule {
  return {
    getProfileAsync: (request, signal) => handlers.getProfile.handleAsync(request, signal),
    saveProfileAsync: (request, signal) => handlers.saveProfile.handleAsync(request, signal),
    listTradesAsync: (request, signal) => handlers.listTrades.handleAsync(request, signal),
    openTradeAsync: (request, signal) => handlers.openTrade.handleAsync(request, signal),
    closeTradeAsync: (request, signal) => handlers.closeTrade.handleAsync(request, signal),
    deleteTradeAsync: (request, signal) => handlers.deleteTrade.handleAsync(request, signal),
  };
}
