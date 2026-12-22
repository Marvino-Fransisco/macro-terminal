import { EmptyState } from "bokman-ui/empty-state";
import { TradingViewWidget } from "@/components/shared/trading-view-widget";
import { ActionButton, ActionError, addTicker, getProfile, PinButton, removeTicker } from "@/modules/workspace";
import { getCompany, getInsiderTrades } from "../api/get-equity";
import { PriceNotice } from "@/modules/prices";
import { CompanyFacts } from "../components/company-facts";
import { CompanyValuation } from "../components/company-valuation";
import { FilingList } from "../components/filing-list";
import { InsiderSection } from "../components/insider-section";
import { PeriodTable } from "../components/period-table";
import { TickerForm } from "../components/ticker-form";
import { chartSymbol, companyPath } from "../lib/format";
import { QUARTER_LINES, YEAR_LINES } from "../lib/period-lines";

const YEARS = 6;
const QUARTERS = 6;
const PAGE = "/stocks/company";

type CompanyViewProps = { ticker?: string | undefined; error?: string | undefined };

export async function CompanyView({ ticker, error }: CompanyViewProps) {
  const symbol = (ticker ?? "").trim().toUpperCase();

  const [company, insiders, profile] = await Promise.all([
    symbol ? getCompany(symbol).catch(() => null) : null,
    symbol ? getInsiderTrades(symbol).catch(() => null) : null,
    getProfile(),
  ]);

  if (!company) {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <h1>Company lookup</h1>
          <p className="text-muted-foreground">
            Revenue, margins, debt, results days and insider trades of a US-listed company, from its SEC filings.
          </p>
        </div>
        <TickerForm action={PAGE} name="ticker" submit="Open" />
        {symbol && (
          <EmptyState
            title={`Nothing found for ${symbol}`}
            description="About 40 large companies work out of the box. For every other ticker the backend needs SEC_USER_AGENT set, because the SEC asks for a contact before it shares its full ticker list."
          />
        )}
      </div>
    );
  }

  const back = companyPath(company.ticker);
  const isWatched = profile.watchlist.includes(company.ticker);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1>
            {company.name} ({company.ticker})
          </h1>
          <p className="text-muted-foreground">{[company.industry, company.exchange].filter(Boolean).join(" · ")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ActionButton
            action={isWatched ? removeTicker : addTicker}
            fields={{ symbol: company.ticker, back }}
            label={isWatched ? "Remove from watchlist" : "Add to watchlist"}
          />
          <PinButton pin={{ kind: "chart", reference: company.ticker }} pins={profile.pins} back={back} />
        </div>
      </div>
      <ActionError error={error} />
      <CompanyFacts company={company} />
      {company.price.isAvailable ? <CompanyValuation company={company} /> : <PriceNotice isConnected={false} />}
      <TradingViewWidget
        name="advanced-chart"
        label={`${company.ticker} price chart`}
        config={{
          symbol: chartSymbol(company.ticker, company.exchange),
          interval: "D",
          style: "1",
          timezone: "Etc/UTC",
        }}
        className="h-[32rem]"
      />
      <section className="flex flex-col gap-3">
        <h2>By year</h2>
        <PeriodTable label="Results by year" periods={company.years.slice(-YEARS)} lines={YEAR_LINES} />
      </section>
      <section className="flex flex-col gap-3">
        <h2>By quarter</h2>
        <PeriodTable label="Results by quarter" periods={company.quarters.slice(-QUARTERS)} lines={QUARTER_LINES} />
      </section>
      <section className="flex flex-col gap-3">
        <div>
          <h2>Valuation and ratios</h2>
          <p className="text-muted-foreground">Price-based ratios such as P/E, from TradingView.</p>
        </div>
        <TradingViewWidget
          name="financials"
          label={`${company.ticker} ratios`}
          config={{
            symbol: chartSymbol(company.ticker, company.exchange),
            displayMode: "regular",
            isTransparent: true,
          }}
          className="h-[36rem]"
        />
      </section>
      <section className="flex flex-col gap-3">
        <h2>Insider trades</h2>
        <InsiderSection insiders={insiders} />
      </section>
      <FilingList filings={company.filings} />
      <p className="text-xs text-muted-foreground">
        Figures come from the company&apos;s own SEC filings. Companies tag their numbers differently, so a dash means
        the line was not found, not that it is zero. Banks and insurers report few of these lines. Not financial advice.
      </p>
    </div>
  );
}
