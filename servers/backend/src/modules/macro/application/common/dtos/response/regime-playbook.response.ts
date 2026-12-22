import type { SectorPerformanceResponse } from "./sector-performance.response";

export type RegimePlaybookResponse = {
  readonly regime: number;
  readonly name: string;
  readonly months: number;
  readonly episodes: number;
  readonly market: number;
  readonly sectors: readonly SectorPerformanceResponse[];
};
