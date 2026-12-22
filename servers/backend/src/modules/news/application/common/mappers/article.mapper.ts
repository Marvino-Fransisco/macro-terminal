import type { FeedArticleModel } from "../dtos/params/feed-article.model";
import type { ArticleResponse } from "../dtos/response/article.response";

export const toArticleResponse = (article: FeedArticleModel): ArticleResponse => ({
  ...article,
  publishedAt: article.publishedAt.toISOString(),
});
