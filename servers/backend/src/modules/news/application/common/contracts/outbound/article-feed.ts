import type { FeedArticleModel } from "../../dtos/params/feed-article.model";

export interface ArticleFeed {
  readonly source: string;
  listArticlesAsync(signal?: AbortSignal): Promise<readonly FeedArticleModel[]>;
}
