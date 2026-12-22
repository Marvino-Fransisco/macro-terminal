const UNITED_STATES = "United States";

export const RSS_FEEDS = [
  {
    source: "Federal Reserve",
    region: UNITED_STATES,
    url: "https://www.federalreserve.gov/feeds/press_all.xml",
  },
  {
    source: "Fed speeches",
    region: UNITED_STATES,
    url: "https://www.federalreserve.gov/feeds/speeches.xml",
  },
  {
    source: "Bureau of Economic Analysis",
    region: UNITED_STATES,
    url: "https://apps.bea.gov/rss/rss.xml",
  },
  {
    source: "Census Bureau",
    region: UNITED_STATES,
    url: "https://www.census.gov/economic-indicators/indicator.xml",
  },
  {
    source: "European Central Bank",
    region: "Euro area",
    url: "https://www.ecb.europa.eu/rss/press.html",
  },
  {
    source: "Bank of England",
    region: "United Kingdom",
    url: "https://www.bankofengland.co.uk/rss/news",
  },
  {
    source: "Bank of Japan",
    region: "Japan",
    url: "https://www.boj.or.jp/en/rss/whatsnew.xml",
  },
  {
    source: "Swiss National Bank",
    region: "Switzerland",
    url: "https://www.snb.ch/public/en/rss/pressrel",
  },
  {
    source: "Bank of Canada",
    region: "Canada",
    url: "https://www.bankofcanada.ca/content_type/press-releases/feed/",
  },
  {
    source: "Reserve Bank of New Zealand",
    region: "New Zealand",
    url: "https://www.rbnz.govt.nz/feeds/news",
  },
  {
    source: "BIS central bank speeches",
    region: "Global",
    url: "https://www.bis.org/doclist/cbspeeches.rss",
  },
] as const;

export const FEED_LIFETIME_MS = 600_000;
export const FEED_RETRY_MS = 120_000;
export const FEED_TIMEOUT_MS = 10_000;
export const FEED_RETRIES = 1;
export const FEED_INTERVAL_MS = 0;
export const MAX_ITEMS_PER_FEED = 40;
export const MAX_SUMMARY_LENGTH = 280;
export const WEB_PROTOCOLS: ReadonlySet<string> = new Set(["https:", "http:"]);
