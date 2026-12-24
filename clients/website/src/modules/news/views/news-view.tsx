import { DeskSnapshot } from "@/components/shared/desk-snapshot";
import { EmptyState } from "bokman-ui/empty-state";
import { TradingViewWidget } from "@/components/shared/trading-view-widget";
import { ActionError, getProfile } from "@/modules/workspace";
import { getNews } from "../api/get-news";
import { ArticleList } from "../components/article-list";
import { LinkTabs } from "../components/link-tabs";
import { PreferencesForm } from "../components/preferences-form";
import { filterArticles, MY_TOPICS } from "../lib/filter";

const ALL = "All";
const SHOWN = 40;
const TICKERS_SHOWN = 12;
const STOCKS = "Stocks";
const FOREX = "Forex";
const MARKETS: Record<string, string> = { [STOCKS]: "stock", [FOREX]: "forex" };

type NewsViewProps = { region?: string; feed?: string; error?: string };

const path = (region: string, feed: string) => `/news?${new URLSearchParams({ region, feed }).toString()}`;

export async function NewsView({ region = ALL, feed = STOCKS, error }: NewsViewProps) {
  const [{ articles, unavailableSources }, profile] = await Promise.all([getNews(), getProfile()]);
  const sources = [...new Set([...articles.map(({ source }) => source), ...unavailableSources])].toSorted();
  const topics = profile.followedKeywords.length > 0 ? [MY_TOPICS] : [];
  const regions = [ALL, ...topics, ...new Set(articles.map((article) => article.region))];
  const shown = filterArticles(articles, profile, region, ALL).slice(0, SHOWN);
  const feeds = [STOCKS, FOREX, ...profile.watchlist.slice(0, TICKERS_SHOWN)];
  const market = MARKETS[feed];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>News</h1>
        <p className="text-muted-foreground">Releases from central banks and US agencies, next to market headlines.</p>
      </div>
      <DeskSnapshot
        items={[
          { label: "Releases shown", value: shown.length },
          { label: "Sources", value: sources.length },
          { label: "Unavailable", value: unavailableSources.length },
          { label: "Headlines", value: feeds.includes(feed) ? feed : "—" },
        ]}
      />
      <ActionError error={error} />
      <PreferencesForm sources={sources} profile={profile} back={path(region, feed)} />
      <div className="grid items-start gap-3 xl:grid-cols-[1.2fr_1fr]">
        <section className="flex min-w-0 flex-col gap-3 border bg-base p-3">
          <h2>Official releases</h2>
          <LinkTabs label="Region" current={region} items={regions.map((name) => ({ name, href: path(name, feed) }))} />
          {shown.length > 0 ? (
            <ArticleList articles={shown} />
          ) : (
            <EmptyState title="Nothing here" description="No release matches this filter and your news choices." />
          )}
          {unavailableSources.length > 0 && (
            <p className="text-xs text-muted-foreground">Not answering right now: {unavailableSources.join(", ")}.</p>
          )}
        </section>
        <section className="flex min-w-0 flex-col gap-3 border bg-base p-3">
          <h2>Market headlines</h2>
          <LinkTabs
            label="Headlines for"
            current={feed}
            items={feeds.map((name) => ({ name, href: path(region, name) }))}
          />
          <TradingViewWidget
            name="timeline"
            label={`${feed} headlines`}
            config={
              market
                ? { feedMode: "market", market, displayMode: "regular", isTransparent: true }
                : { feedMode: "symbol", symbol: feed.replaceAll("-", "."), displayMode: "regular", isTransparent: true }
            }
            className="h-[48rem]"
          />
        </section>
      </div>
    </div>
  );
}
