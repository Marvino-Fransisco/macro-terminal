import type { FeedArticleModel } from "../../../../application/common/dtos/params/feed-article.model";
import { MAX_SUMMARY_LENGTH, WEB_PROTOCOLS } from "../../constants/feeds";
import type { RssFeedResponse } from "../dtos/response/rss-feed.response";

const toPlainText = (html: string): string =>
  html
    .replaceAll(/<!--[^>]*-->/g, " ")
    .replaceAll(/<[^<>]*>/g, " ")
    .replaceAll(/\s+/g, " ")
    .trim();

const toSummary = (html: string, title: string): string => {
  const summary = toPlainText(html);

  if (summary === title) {
    return "";
  }

  return summary.length > MAX_SUMMARY_LENGTH
    ? `${summary.slice(0, MAX_SUMMARY_LENGTH).trimEnd()}…`
    : summary;
};

export function toFeedArticles(
  items: RssFeedResponse,
  source: string,
  region: string,
): FeedArticleModel[] {
  return items.flatMap(({ title: rawTitle, link, description, pubDate, ...item }) => {
    const title = toPlainText(rawTitle);
    const url = URL.parse(link.trim());
    const publishedAt = new Date(pubDate || item["dc:date"]);
    const isUsable = title !== "" && url !== null && WEB_PROTOCOLS.has(url.protocol);

    return isUsable && Number.isFinite(publishedAt.getTime())
      ? [
          {
            title,
            url: url.toString(),
            summary: toSummary(description, title),
            source,
            region,
            publishedAt,
          },
        ]
      : [];
  });
}
