import { EmptyState } from "bokman-ui/empty-state";
import { TradingViewWidget } from "@/components/shared/trading-view-widget";
import { getPrices, PriceNotice } from "@/modules/prices";
import { ActionButton, ActionError, addTicker, getProfile, PinButton, removeTicker } from "@/modules/workspace";
import { getEarnings } from "../api/get-equity";
import { EarningsTable } from "../components/earnings-table";
import { PriceTable } from "../components/price-table";
import { TickerForm } from "../components/ticker-form";
import { chartSymbol } from "../lib/format";

const BACK = "/watchlist";

type WatchlistViewProps = { error?: string | undefined };

export async function WatchlistView({ error }: WatchlistViewProps) {
  const { watchlist, pins } = await getProfile();

  const [earnings, { isConnected, prices }] = await Promise.all([
    getEarnings(watchlist).catch(() => []),
    getPrices(watchlist),
  ]);

  const rows = watchlist.map(
    (ticker) =>
      earnings.find((item) => item.ticker === ticker) ?? {
        ticker,
        name: null,
        lastReported: null,
        estimatedNext: null,
        history: [],
      },
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>Watchlist</h1>
        <p className="text-muted-foreground">
          Your own list of US stocks. It feeds the results calendar, the news page and your dashboard. Add several at
          once with commas.
        </p>
      </div>
      <ActionError error={error} />
      <TickerForm action={addTicker} name="symbol" submit="Add" back={BACK} maxLength={200} />
      {watchlist.length > 0 ? (
        <>
          <TradingViewWidget
            name="market-quotes"
            label="Watchlist prices"
            config={{
              symbolsGroups: [
                { name: "Watchlist", symbols: watchlist.map((ticker) => ({ name: chartSymbol(ticker) })) },
              ],
              showSymbolLogo: true,
              isTransparent: true,
            }}
            className="h-[28rem]"
          />
          <PriceNotice isConnected={isConnected} />
          {prices.length > 0 && <PriceTable prices={prices} />}
          <EarningsTable
            rows={rows}
            actions={(ticker) => (
              <div className="flex flex-wrap justify-end gap-2">
                <PinButton pin={{ kind: "chart", reference: ticker }} pins={pins} back={BACK} />
                <ActionButton
                  action={removeTicker}
                  fields={{ symbol: ticker, back: BACK }}
                  label="Remove"
                  variant="ghost"
                />
              </div>
            )}
          />
        </>
      ) : (
        <EmptyState title="Your watchlist is empty" description="Add a ticker above, such as AAPL, MSFT or NVDA." />
      )}
    </div>
  );
}
