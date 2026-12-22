import { summarizeGroup } from "../../../domain/shared/value-objects/trader-group";
import { WEEKS_SHOWN, type POSITIONING_MARKETS } from "../constants/markets";
import type { PositionReportModel } from "../dtos/params/position-report.model";
import type { PositionResponse } from "../dtos/response/position.response";

export function toPositionResponse(
  { code, currency, name }: (typeof POSITIONING_MARKETS)[number],
  reports: readonly PositionReportModel[],
): PositionResponse | undefined {
  const weeks = reports
    .filter(({ marketCode }) => marketCode === code)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-WEEKS_SHOWN);

  const latest = weeks.at(-1);
  const history = weeks.map(({ date, leveragedNet }) => ({ date, net: leveragedNet }));
  const leveraged = summarizeGroup(history);

  const assetManagers = summarizeGroup(
    weeks.map(({ date, assetManagerNet }) => ({ date, net: assetManagerNet })),
  );

  return latest && leveraged && assetManagers
    ? {
        currency,
        name,
        reportDate: latest.date,
        openInterest: latest.openInterest,
        leveraged,
        assetManagers,
        history,
      }
    : undefined;
}
