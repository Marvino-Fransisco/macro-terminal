import { parseProviderNumber } from "@/platform/fetching/provider-http-client";
import type { MonthlyReturnsRowModel } from "../../../../application/common/dtos/params/monthly-returns-row.model";
import type { SectorMonth } from "../../../../domain/feature-observations/value-objects/sector-study";
import { CASH_COLUMN, MARKET_COLUMN, MISSING_LIMIT, YEAR_LENGTH } from "../../constants/ken-french";

export function toMonthlyRows(csv: string): MonthlyReturnsRowModel[] {
  const lines = csv.split(/\r?\n/);
  const start = lines.findIndex((line) => line.startsWith(","));
  const names = (lines[start] ?? "").split(",").slice(1);
  const end = lines.findIndex((line, index) => index > start && !/^\d{6},/.test(line));

  return lines.slice(start + 1, end === -1 ? undefined : end).map((line) => {
    const [period = "", ...cells] = line.split(",");

    return {
      month: `${period.slice(0, YEAR_LENGTH)}-${period.slice(YEAR_LENGTH)}`,
      values: Object.fromEntries(
        names.flatMap((name, index) => {
          const value = parseProviderNumber(cells[index]);

          return value === undefined || value < MISSING_LIMIT ? [] : [[name.trim(), value]];
        }),
      ),
    };
  });
}

export function toSectorMonths(industries: string, factors: string): SectorMonth[] {
  const markets = new Map(
    toMonthlyRows(factors).flatMap(({ month, values }) => {
      const premium = values[MARKET_COLUMN];
      const cash = values[CASH_COLUMN];

      return premium === undefined || cash === undefined ? [] : [[month, premium + cash]];
    }),
  );

  return toMonthlyRows(industries).flatMap(({ month, values }) => {
    const market = markets.get(month);

    return market === undefined ? [] : [{ month, market, returns: values }];
  });
}
