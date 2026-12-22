export type MonthlyReturnsRowModel = {
  readonly month: string;
  readonly values: Readonly<Record<string, number>>;
};
