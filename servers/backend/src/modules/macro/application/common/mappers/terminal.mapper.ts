import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import { METRICS } from "../constants/metrics";
import { SCENARIOS } from "../constants/scenarios";
import { OUTLOOKS, OUTLOOKS_REVIEWED_ON } from "../constants/outlooks";
import { SIGNALS } from "../constants/signals";
import { TILT_RULES } from "../constants/tilt-rules";
import {
  evaluateConditions,
  type Condition,
  type LatestPoints,
} from "../../../domain/shared/value-objects/condition";
import type { Scenario } from "../../../domain/shared/value-objects/scenario";
import { findMetric } from "../../../domain/shared/value-objects/metric";
import { currentBranch, type Outlook } from "../../../domain/shared/value-objects/outlook";
import { currentBand, type Signal } from "../../../domain/shared/value-objects/signal";
import type { Thesis } from "../../../domain/shared/value-objects/thesis";
import { marketTilt } from "../../../domain/shared/value-objects/tilt";
import type { Series } from "../../../domain/series/series.entity";
import { providerAttributions } from "../../../domain/shared/constants/attribution";
import type { MarketResponse } from "../dtos/response/market.response";
import type { OutlookResponse } from "../dtos/response/outlook.response";
import type { ReadingResponse } from "../dtos/response/reading.response";
import type { RefreshStatusResponse } from "../dtos/response/refresh-status.response";
import type { SignalResponse } from "../dtos/response/signal.response";
import type { TerminalResponse } from "../dtos/response/terminal.response";
import type { ThesisBranchResponse } from "../dtos/response/thesis-branch.response";
import type { ThesisResponse } from "../dtos/response/thesis.response";

const toReadingResponse = (code: string, latest: LatestPoints): ReadingResponse => ({
  ...findMetric(METRICS, code),
  latest: latest.get(code) ?? null,
});

const toBranchResponse = (
  conditions: readonly Condition[],
  latest: LatestPoints,
): ThesisBranchResponse => ({
  state: evaluateConditions(conditions, latest),
  conditions: conditions.map(({ code, ...range }) => ({
    ...range,
    reading: toReadingResponse(code, latest),
  })),
});

function toSignalResponse(signal: Signal, latest: LatestPoints): SignalResponse {
  const bandPoint = latest.get(signal.bandCode);

  return {
    reading: { ...toReadingResponse(signal.code, latest), name: signal.name },
    compare: signal.compareCode === null ? null : toReadingResponse(signal.compareCode, latest),
    formula: signal.formula,
    bands: signal.bands,
    bandsApplyToValue: signal.bandCode === signal.code,
    current: (bandPoint && currentBand(signal.bands, bandPoint.value)) ?? null,
  };
}

function toOutlookResponse(outlook: Outlook, latest: LatestPoints): OutlookResponse {
  const { code, ...content } = outlook;
  const point = latest.get(code);

  return {
    ...content,
    reading: toReadingResponse(code, latest),
    current: (point && currentBranch(outlook, point.value)?.kind) ?? null,
  };
}

const toThesisResponse = (thesis: Thesis, latest: LatestPoints): ThesisResponse => ({
  ...toBranchResponse(thesis.conditions, latest),
  title: thesis.title,
  claim: thesis.claim,
  drivers: thesis.driverCodes.map((code) => toReadingResponse(code, latest)),
  antitheses: thesis.antitheses.map(({ trigger, outcome, conditions }) => ({
    ...toBranchResponse(conditions, latest),
    trigger,
    outcome,
  })),
  watch: thesis.watch,
  analog: thesis.analog,
});

const toMarketResponse = (scenario: Scenario, latest: LatestPoints): MarketResponse => ({
  code: scenario.code,
  name: scenario.name,
  tilt: marketTilt(scenario.code, TILT_RULES, latest),
  prices: scenario.priceCodes.map((code) => toReadingResponse(code, latest)),
  theses: scenario.theses.map((thesis) => toThesisResponse(thesis, latest)),
});

function toRefreshStatusResponse(
  series: readonly Series[],
  isCalculating: boolean,
  now: Date,
): RefreshStatusResponse {
  const polled = series.flatMap(({ lastPolledAt }) =>
    lastPolledAt ? [lastPolledAt.getTime()] : [],
  );

  return {
    total: series.length,
    waiting: series.filter(({ nextPollAt }) => nextPollAt <= now).length,
    isCalculating,
    lastPolledAt: polled.length > 0 ? new Date(Math.max(...polled)) : null,
  };
}

export function toTerminalResponse(
  country: CountryIso3,
  series: readonly Series[],
  latest: LatestPoints,
  isCalculating: boolean,
  now: Date,
): TerminalResponse {
  return {
    country,
    signals: SIGNALS.map((signal) => toSignalResponse(signal, latest)),
    outlooks: OUTLOOKS.map((outlook) => toOutlookResponse(outlook, latest)),
    outlooksReviewedOn: OUTLOOKS_REVIEWED_ON,
    markets: SCENARIOS.map((scenario) => toMarketResponse(scenario, latest)),
    refresh: toRefreshStatusResponse(series, isCalculating, now),
    attributions: providerAttributions(
      series.map(({ provider }) => provider),
      true,
    ),
  };
}
