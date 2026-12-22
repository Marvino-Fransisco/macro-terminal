import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { WorkspaceModule } from "../api/public/workspace-module";
import { createWorkspaceModule } from "../api/public/workspace.module";
import { createSaveProfileHandler } from "../application/profiles/commands/save-profile.handler";
import { createGetProfileHandler } from "../application/profiles/queries/get-profile.handler";
import { createCloseTradeHandler } from "../application/trades/commands/close-trade.handler";
import { createDeleteTradeHandler } from "../application/trades/commands/delete-trade.handler";
import { createOpenTradeHandler } from "../application/trades/commands/open-trade.handler";
import { createListTradesHandler } from "../application/trades/queries/list-trades.handler";
import { createGetProfileQuery } from "./postgresql/profiles/queries/get-profile.query";
import { createProfileRepository } from "./postgresql/profiles/repositories/profile-repository";
import { createListTradesQuery } from "./postgresql/trades/queries/list-trades.query";
import { createTradeRepository } from "./postgresql/trades/repositories/trade-repository";

export function composeWorkspaceModule(db: Database, clock: Clock): WorkspaceModule {
  const profiles = createProfileRepository(db);
  const trades = createTradeRepository(db);

  return createWorkspaceModule({
    getProfile: createGetProfileHandler(createGetProfileQuery(db)),
    saveProfile: createSaveProfileHandler(profiles, clock),
    listTrades: createListTradesHandler(createListTradesQuery(db)),
    openTrade: createOpenTradeHandler(trades, clock),
    closeTrade: createCloseTradeHandler(trades, clock),
    deleteTrade: createDeleteTradeHandler(trades),
  });
}
