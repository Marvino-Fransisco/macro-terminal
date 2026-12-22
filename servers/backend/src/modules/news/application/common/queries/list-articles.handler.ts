import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { MAX_ARTICLES } from "../constants/limits";
import type { ArticleFeed } from "../contracts/outbound/article-feed";
import type { NewsResponse } from "../dtos/response/news.response";
import { toArticleResponse } from "../mappers/article.mapper";

export function createListArticlesHandler(feeds: readonly ArticleFeed[], clock: Clock) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<NewsResponse> {
      const results = await Promise.allSettled(feeds.map((feed) => feed.listArticlesAsync(signal)));

      const now = clock.now();

      const articles = results
        .flatMap((result) => (result.status === "fulfilled" ? result.value : []))
        .filter(({ publishedAt }) => publishedAt <= now)
        .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

      return {
        articles: articles.slice(0, MAX_ARTICLES).map(toArticleResponse),
        unavailableSources: feeds.flatMap(({ source }, index) =>
          results[index]?.status === "rejected" ? [source] : [],
        ),
      };
    },
  };
}
