export interface CompanyDirectory {
  findCikAsync(ticker: string, signal?: AbortSignal): Promise<number | undefined>;
}
