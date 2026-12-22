import { expect, test } from "bun:test";
import { composeEquityModule } from "@/modules/equity/infrastructure/equity.registration";
import { createSecCompanyDirectory } from "@/modules/equity/infrastructure/sec/v1/sec-company-directory";
import { createSecCompanyFactSource } from "@/modules/equity/infrastructure/sec/v1/sec-company-fact-source";
import { createSecCompanyFilingSource } from "@/modules/equity/infrastructure/sec/v1/sec-company-filing-source";
import { createSecFundHoldingSource } from "@/modules/equity/infrastructure/sec/v1/sec-fund-holding-source";
import { createSecInsiderReportSource } from "@/modules/equity/infrastructure/sec/v1/sec-insider-report-source";

const clock = { now: () => new Date("2026-12-22T00:00:00Z") };
const DATA = "https://data.sec.test";
const ARCHIVE = "https://www.sec.test";

const report = {
  form: "4",
  filedOn: "2026-12-17",
  reportedOn: "2026-12-15",
  accession: "0001140361-26-048649",
  folder: "000114036126048649",
  document: "xslF345X06/form4.xml",
  items: [],
};

const submissions = {
  name: "Apple Inc.",
  sicDescription: "Electronic Computers",
  exchanges: ["Nasdaq"],
  fiscalYearEnd: "0925",
  filings: {
    recent: {
      accessionNumber: ["0001140361-26-048649", "0000320193-26-000024"],
      filingDate: ["2026-12-17", "2026-11-02"],
      reportDate: ["2026-12-15", "2026-11-02"],
      form: ["4", "8-K"],
      primaryDocument: ["xslF345X06/form4.xml", "aapl-20261102.htm"],
      items: ["", "2.02,9.01"],
    },
  },
};

const form4 = `<?xml version="1.0"?><ownershipDocument>
  <reportingOwner>
    <reportingOwnerId><rptOwnerCik>1</rptOwnerCik><rptOwnerName> COOK TIMOTHY D </rptOwnerName></reportingOwnerId>
    <reportingOwnerRelationship><isDirector>1</isDirector><isOfficer>true</isOfficer><officerTitle>Chief Executive Officer</officerTitle></reportingOwnerRelationship>
  </reportingOwner>
  <nonDerivativeTable>
    <nonDerivativeTransaction>
      <transactionDate><value>2026-12-15</value></transactionDate>
      <transactionCoding><transactionCode>S</transactionCode></transactionCoding>
      <transactionAmounts>
        <transactionShares><value>1000</value></transactionShares>
        <transactionPricePerShare><value>250.5</value></transactionPricePerShare>
      </transactionAmounts>
      <postTransactionAmounts><sharesOwnedFollowingTransaction><value>3000000</value></sharesOwnedFollowingTransaction></postTransactionAmounts>
    </nonDerivativeTransaction>
    <nonDerivativeTransaction>
      <transactionDate><value>2026-12-15</value></transactionDate>
      <transactionCoding><transactionCode>A</transactionCode></transactionCoding>
      <transactionAmounts>
        <transactionShares><value>500</value></transactionShares>
        <transactionPricePerShare><value>0</value></transactionPricePerShare>
      </transactionAmounts>
    </nonDerivativeTransaction>
  </nonDerivativeTable>
  <derivativeTable></derivativeTable>
</ownershipDocument>`;

const table = `<?xml version="1.0"?><informationTable xmlns="http://www.sec.gov/edgar/document/thirteenf/informationtable">
  <infoTable><nameOfIssuer>APPLE INC</nameOfIssuer><titleOfClass>COM</titleOfClass><cusip>037833100</cusip><value>1000</value>
    <shrsOrPrnAmt><sshPrnamt>10</sshPrnamt><sshPrnamtType>SH</sshPrnamtType></shrsOrPrnAmt></infoTable>
  <infoTable><nameOfIssuer>APPLE INC</nameOfIssuer><titleOfClass>COM</titleOfClass><cusip>037833100</cusip><value>500</value>
    <shrsOrPrnAmt><sshPrnamt>5</sshPrnamt><sshPrnamtType>SH</sshPrnamtType></shrsOrPrnAmt><putCall>Put</putCall></infoTable>
</informationTable>`;

test("a company's filings are read from the submissions file", async () => {
  const urls: string[] = [];

  const source = createSecCompanyFilingSource(DATA, clock, {
    jsonAsync: async (url) => {
      urls.push(url.toString());

      return submissions;
    },
  });

  const company = await source.getFilingsAsync(320193);

  expect(urls).toEqual(["https://data.sec.test/submissions/CIK0000320193.json"]);

  expect(company).toMatchObject({
    name: "Apple Inc.",
    exchange: "Nasdaq",
    fiscalYearEnd: "0925",
  });

  expect(company.filings[1]).toMatchObject({
    form: "8-K",
    folder: "000032019326000024",
    items: ["2.02", "9.01"],
  });
});

test("only the wanted lines are taken from the company facts", async () => {
  const source = createSecCompanyFactSource(DATA, clock, {
    jsonAsync: async () => ({
      facts: {
        "us-gaap": {
          Revenues: {
            units: {
              USD: [{ start: "2025-01-01", end: "2025-12-31", val: 10, filed: "2026-02-01" }],
            },
          },
          Assets: { units: { USD: [{ end: "2025-12-31", val: 7, filed: "2026-02-01" }] } },
          Goodwill: { units: { USD: [{ end: "2025-12-31", val: 1, filed: "2026-02-01" }] } },
          GrossProfit: "broken",
        },
      },
    }),
  });

  expect(await source.listFactsAsync(1)).toEqual([
    { tag: "Revenues", start: "2025-01-01", end: "2025-12-31", value: 10, filed: "2026-02-01" },
    { tag: "Assets", start: null, end: "2025-12-31", value: 7, filed: "2026-02-01" },
  ]);
});

test("an insider report becomes one row per share transaction", async () => {
  const urls: string[] = [];

  const source = createSecInsiderReportSource(ARCHIVE, clock, {
    textAsync: async (url) => {
      urls.push(url.toString());

      return form4;
    },
  });

  const trades = await source.listTradesAsync(320193, report);

  expect(urls).toEqual([
    "https://www.sec.test/Archives/edgar/data/320193/000114036126048649/form4.xml",
  ]);

  expect(trades).toEqual([
    {
      filedOn: "2026-12-17",
      tradedOn: "2026-12-15",
      insider: "COOK TIMOTHY D",
      role: "Chief Executive Officer",
      code: "S",
      shares: 1000,
      price: 250.5,
      sharesAfter: 3_000_000,
    },
    {
      filedOn: "2026-12-17",
      tradedOn: "2026-12-15",
      insider: "COOK TIMOTHY D",
      role: "Chief Executive Officer",
      code: "A",
      shares: 500,
      price: null,
      sharesAfter: null,
    },
  ]);
});

test("fund holdings come from the table file of the report, without options", async () => {
  const urls: string[] = [];

  const source = createSecFundHoldingSource(ARCHIVE, clock, {
    jsonAsync: async (url) => {
      urls.push(url.toString());

      return { directory: { item: [{ name: "primary_doc.xml" }, { name: "table.xml" }] } };
    },
    textAsync: async (url) => {
      urls.push(url.toString());

      return table;
    },
  });

  expect(await source.listHoldingsAsync(1067983, report)).toEqual([
    { issuer: "APPLE INC", cusip: "037833100", value: 1000, shares: 10 },
  ]);

  expect(urls).toEqual([
    "https://www.sec.test/Archives/edgar/data/1067983/000114036126048649/index.json",
    "https://www.sec.test/Archives/edgar/data/1067983/000114036126048649/table.xml",
  ]);
});

test("the built-in companies are found without the full ticker list", async () => {
  const directory = createSecCompanyDirectory(ARCHIVE, clock, undefined);

  expect(await directory.findCikAsync("AAPL")).toBe(320193);
  expect(await directory.findCikAsync("ZZZZ")).toBeUndefined();
});

test("other tickers are found in the full list when it can be read", async () => {
  const directory = createSecCompanyDirectory(ARCHIVE, clock, {
    jsonAsync: async () => ({ "0": { cik_str: 1234, ticker: "Zzzz", title: "Z" } }),
  });

  expect(await directory.findCikAsync("ZZZZ")).toBe(1234);
});

test("an unknown fund and a bad ticker are refused", async () => {
  const equity = composeEquityModule(DATA, ARCHIVE, undefined, clock);

  await expect(equity.getFundHoldingsAsync("1")).rejects.toThrow("Equity.Fund.NotFound");
  await expect(equity.getCompanyAsync("??")).rejects.toThrow("Equity.Ticker.Invalid");
  await expect(equity.getCompanyAsync("ZZZZ")).rejects.toThrow("Equity.Company.NotFound");
  expect((await equity.listFundsAsync()).length).toBeGreaterThan(5);
});
