export const SUBMISSIONS_PATH = "/submissions";
export const FACTS_PATH = "/api/xbrl/companyfacts";
export const TICKERS_PATH = "/files/company_tickers.json";
export const ARCHIVE_PATH = "/Archives/edgar/data";
export const INDEX_FILE = "index.json";
export const COVER_FILE = "primary_doc.xml";
export const XML_SUFFIX = ".xml";
export const CIK_LENGTH = 10;
export const TAXONOMY = "us-gaap";
export const VALUE_UNITS = ["USD", "USD/shares", "shares"] as const;
export const REQUEST_INTERVAL_MS = 150;
export const REQUEST_TIMEOUT_MS = 20_000;
export const REQUEST_RETRIES = 1;
export const FILINGS_LIFETIME_MS = 3_600_000;
export const FACTS_LIFETIME_MS = 21_600_000;
export const TICKERS_LIFETIME_MS = 86_400_000;
export const REPORT_LIFETIME_MS = 2_592_000_000;
export const RETRY_MS = 300_000;
export const LIST_TAGS: ReadonlySet<string> = new Set([
  "reportingOwner",
  "nonDerivativeTransaction",
  "infoTable",
]);
export const TRUE_FLAGS: ReadonlySet<string> = new Set(["1", "true"]);
export const OPTION_TYPES: ReadonlySet<string> = new Set(["Put", "Call"]);
