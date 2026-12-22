import { EmptyState } from "bokman-ui/empty-state";
import Link from "next/link";
import { TradingViewWidget } from "@/components/shared/trading-view-widget";
import { GaugeCard } from "@/modules/macro";
import { getAuctions, getMarketWeather } from "../api/get-market-weather";
import { AuctionTable } from "../components/auction-table";

const NONE = { isAvailable: false, upcoming: [], results: [] };

export async function BondsView() {
  const [gauge, auctions] = await Promise.all([getMarketWeather("bonds"), getAuctions().catch(() => NONE)]);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1>Bond weather</h1>
        <p className="text-muted-foreground">
          Are the Fed, inflation and the mood of investors helping or hurting US Treasury prices right now? Prices rise
          when yields fall.
        </p>
      </div>
      <GaugeCard
        label="What the bond weather is based on"
        gauge={gauge}
        up={{ label: "Helps bond prices", tone: "good" }}
        down={{ label: "Hurts bond prices", tone: "bad" }}
      />
      <p>
        <Link href="/yield-curve" className="underline underline-offset-4">
          See the yield curve and how it moved
        </Link>
      </p>
      <section className="flex flex-col gap-3">
        <div>
          <h2>Coming Treasury auctions</h2>
          <p className="text-muted-foreground">
            Notes and bonds the Treasury has announced. Big auctions can push yields up on the day.
          </p>
        </div>
        {auctions.upcoming.length > 0 ? (
          <AuctionTable label="Coming Treasury auctions" auctions={auctions.upcoming} hasResults={false} />
        ) : (
          <EmptyState
            title="No note or bond auction is announced"
            description="The Treasury announces each auction about a week ahead."
          />
        )}
      </section>
      {auctions.results.length > 0 && (
        <section className="flex flex-col gap-3">
          <div>
            <h2>Latest auction results</h2>
            <p className="text-muted-foreground">
              Bids per dollar sold shows how many buyers came. Demand compares it with the last auctions of the same
              security.
            </p>
          </div>
          <AuctionTable label="Latest auction results" auctions={auctions.results} hasResults />
        </section>
      )}
      <section className="flex flex-col gap-3">
        <h2>10-year Treasury yield</h2>
        <TradingViewWidget
          name="advanced-chart"
          label="10-year Treasury yield chart"
          config={{ symbol: "TVC:US10Y", interval: "D", style: "1", timezone: "Etc/UTC" }}
          className="h-[32rem]"
        />
      </section>
      <p className="text-xs text-muted-foreground">
        Auction data comes from TreasuryDirect and covers notes and bonds, not bills or inflation-protected issues. The
        score describes conditions today and does not predict prices. Rules of thumb for learning, not financial advice.
      </p>
    </div>
  );
}
