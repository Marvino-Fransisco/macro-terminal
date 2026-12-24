import { RelativeTime } from "bokman-ui/relative-time";
import type { Article } from "../api/types";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "UTC",
});

type ArticleListProps = { articles: Article[] };

export function ArticleList({ articles }: ArticleListProps) {
  return (
    <ul className="divide-y border-y">
      {articles.map(({ url, title, summary, source, publishedAt }) => (
        <li key={`${source}-${url}-${title}`} className="flex flex-col gap-1 py-3">
          <span className="text-xs text-muted-foreground">
            {source} · <RelativeTime date={publishedAt} locale="en" /> ·{" "}
            <time dateTime={publishedAt}>{dateFormat.format(new Date(publishedAt))} UTC</time>
          </span>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium break-words underline-offset-4 hover:underline"
          >
            {title}
          </a>
          {summary && <p className="break-words text-muted-foreground">{summary}</p>}
        </li>
      ))}
    </ul>
  );
}
