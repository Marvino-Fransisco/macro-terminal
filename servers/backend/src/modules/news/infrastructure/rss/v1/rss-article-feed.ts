import { XMLParser } from "fast-xml-parser";
import { createTimedCache } from "@/platform/caching/timed-cache";
import {
  createProviderHttpClient,
  type ProviderTextClient,
} from "@/platform/fetching/provider-http-client";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { ArticleFeed } from "../../../application/common/contracts/outbound/article-feed";
import {
  FEED_INTERVAL_MS,
  FEED_LIFETIME_MS,
  FEED_RETRIES,
  FEED_RETRY_MS,
  FEED_TIMEOUT_MS,
  MAX_ITEMS_PER_FEED,
  type RSS_FEEDS,
} from "../constants/feeds";
import { rssFeedResponseSchema } from "./dtos/response/rss-feed.response";
import { toFeedArticles } from "./mappers/rss-feed.mapper";

export function createRssArticleFeed(
  { source, region, url }: (typeof RSS_FEEDS)[number],
  clock: Clock,
  http: ProviderTextClient = createProviderHttpClient({
    clock,
    minIntervalMs: FEED_INTERVAL_MS,
    timeoutMs: FEED_TIMEOUT_MS,
    retries: FEED_RETRIES,
  }),
): ArticleFeed {
  const parser = new XMLParser({
    ignoreAttributes: true,
    htmlEntities: true,
    parseTagValue: false,
    isArray: (name) => name === "item",
  });

  const cache = createTimedCache(
    async () => {
      const items = rssFeedResponseSchema.parse(parser.parse(await http.textAsync(new URL(url))));

      return toFeedArticles(items, source, region)
        .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
        .slice(0, MAX_ITEMS_PER_FEED);
    },
    FEED_LIFETIME_MS,
    FEED_RETRY_MS,
    clock,
  );

  return { source, listArticlesAsync: () => cache.getAsync() };
}
