import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { NewsArticles } from "../api/public/news-articles";
import { createNewsModule } from "../api/public/news.module";
import { createListArticlesHandler } from "../application/common/queries/list-articles.handler";
import { RSS_FEEDS } from "./rss/constants/feeds";
import { createRssArticleFeed } from "./rss/v1/rss-article-feed";

export function composeNewsModule(clock: Clock): NewsArticles {
  return createNewsModule(
    createListArticlesHandler(
      RSS_FEEDS.map((feed) => createRssArticleFeed(feed, clock)),
      clock,
    ),
  );
}
