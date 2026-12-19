export type RefreshStatusResponse = {
  total: number;
  waiting: number;
  isCalculating: boolean;
  lastPolledAt: Date | null;
};
