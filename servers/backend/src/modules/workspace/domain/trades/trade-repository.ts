import type { Trade } from "./trade.entity";

export interface TradeRepository {
  getByIdAsync(id: string, signal?: AbortSignal): Promise<Trade | undefined>;
  addAsync(trade: Trade, signal?: AbortSignal): Promise<void>;
  saveAsync(trade: Trade, signal?: AbortSignal): Promise<void>;
  removeAsync(trade: Trade, signal?: AbortSignal): Promise<void>;
}
