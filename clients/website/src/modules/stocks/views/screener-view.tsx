import { EmptyState } from "bokman-ui/empty-state";
import { PriceNotice } from "@/modules/prices";
import { getScreener } from "../api/get-equity";
import { ScreenerForm } from "../components/screener-form";
import { ScreenerTable } from "../components/screener-table";
import { screen, type ScreenerFilter } from "../lib/screener";

type ScreenerViewProps = ScreenerFilter;

export async function ScreenerView(filter: ScreenerViewProps) {
  const { isConnected, rows } = await getScreener();
  const passing = screen(rows, filter);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>Stock screener</h1>
        <p className="text-muted-foreground">
          Filter the built-in large US companies by growth, profit, price and trend. Leave a box empty to skip that
          filter.
        </p>
      </div>
      <PriceNotice isConnected={isConnected} />
      <ScreenerForm filter={filter} isPriced={isConnected} />
      {passing.length > 0 ? (
        <>
          <p className="text-sm text-muted-foreground">
            {passing.length} of {rows.length} companies pass.
          </p>
          <ScreenerTable rows={passing} />
        </>
      ) : (
        <EmptyState title="No company passes" description="Loosen a filter and screen again." />
      )}
      <p className="text-xs text-muted-foreground">
        Growth, margins and debt are from the last full fiscal year in each company&apos;s SEC filings. Price to
        earnings uses that year&apos;s earnings per share and the last daily close; it is left empty after a share split
        until the next annual report. Banks and insurers report few of these lines. A screen finds candidates to study,
        not trades. Not financial advice.
      </p>
    </div>
  );
}
