import { expect, test } from "bun:test";
import { createListArticlesHandler } from "@/modules/news/application/common/queries/list-articles.handler";
import { RSS_FEEDS } from "@/modules/news/infrastructure/rss/constants/feeds";
import { createRssArticleFeed } from "@/modules/news/infrastructure/rss/v1/rss-article-feed";

const clock = { now: () => new Date("2026-12-20T00:00:00Z") };
const [feed] = RSS_FEEDS;
const feedOf = (xml: string) => createRssArticleFeed(feed, clock, { textAsync: async () => xml });

test("an RSS item becomes plain text with a web link", async () => {
  const [article, ...others] = await feedOf(`<rss><channel><item>
    <title><![CDATA[Rates &amp; <b>policy</b>]]></title>
    <link>https://www.federalreserve.gov/a.htm</link>
    <description>&lt;p&gt;Statement&lt;/p&gt;&lt;script&gt;x&lt;/script&gt;</description>
    <pubDate>Fri, 18 Dec 2026 08:30:00 EST</pubDate>
  </item></channel></rss>`).listArticlesAsync();

  expect(others).toEqual([]);

  expect(article).toMatchObject({
    url: "https://www.federalreserve.gov/a.htm",
    source: "Federal Reserve",
    publishedAt: new Date("2026-12-18T13:30:00Z"),
  });

  expect(`${article?.title} ${article?.summary}`).not.toContain("<");
});

test("an RDF feed with Dublin Core dates is read too", async () => {
  const articles = await feedOf(`<rdf:RDF><item><title>Decision</title>
    <link>https://www.bankofcanada.ca/a</link><dc:date>2026-12-10T14:45:00Z</dc:date>
  </item></rdf:RDF>`).listArticlesAsync();

  expect(articles.map(({ title }) => title)).toEqual(["Decision"]);
});

test("a script link and an item without a date are dropped", async () => {
  const articles = await feedOf(`<rss><channel>
    <item><title>A</title><link>javascript:alert(1)</link><pubDate>Fri, 18 Dec 2026 08:30:00 GMT</pubDate></item>
    <item><title>B</title><link>https://a.test</link></item>
  </channel></rss>`).listArticlesAsync();

  expect(articles).toEqual([]);
});

test("one broken source is named and does not hide the others", async () => {
  const article = {
    title: "Works",
    url: "https://a.test/",
    summary: "",
    source: "A",
    region: "Global",
    publishedAt: new Date("2026-12-19T00:00:00Z"),
  };

  const news = await createListArticlesHandler(
    [
      { source: "A", listArticlesAsync: async () => [article] },
      {
        source: "B",
        listArticlesAsync: async () => {
          throw new Error("down");
        },
      },
    ],
    clock,
  ).handleAsync();

  expect(news.articles.map(({ title }) => title)).toEqual(["Works"]);
  expect(news.unavailableSources).toEqual(["B"]);
});
