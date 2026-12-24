# Macro Terminal backend

A TypeScript modular monolith: Bun, Elysia, Drizzle on PostgreSQL (Supabase), Zod and Argon2. The folder layout and the code rules come from [bokman](../../../bokman) and are checked by `bun run lint`.

## Commands

| Command                                             | Use                                                                               |
| --------------------------------------------------- | --------------------------------------------------------------------------------- |
| `bun run start`                                     | HTTP API                                                                          |
| `bun run local`                                     | API and worker together for the local web app, without sign-in, on 127.0.0.1 only |
| `bun run worker`                                    | Ingestion, feature and alert workers                                              |
| `bun run macro <command>`                           | Seeding, validation, backfill, calendar import and coverage                       |
| `bun run typecheck`, `bun run test`, `bun run lint` | Checks before a commit                                                            |
| `bun run db:generate`, `bun run db:migrate`         | Create and apply migrations                                                       |
| `bokman explain BKM023`                             | Why a rule exists and how to fix it                                               |

Database tests run only when `TEST_DATABASE_URL` points to a migrated database; use a throwaway one.

## Local macro terminal

1. In `.env`, set `DATABASE_PROVIDER=local` and `LOCAL_DATABASE_URL=postgresql://postgres:postgres@localhost:5432/macro-terminal` for Docker, or `DATABASE_PROVIDER=supabase` and `DATABASE_URL` for Supabase. Omitting the provider keeps using `DATABASE_URL`. The API, CLI, worker and Drizzle use the same selection. Restart running processes after switching. Supabase Auth is independent.

   Set `FRED_API_URL`, `WORLD_BANK_API_URL` and `FRED_API_KEY` in `.env`. `BLS_API_KEY` is optional: without it BLS gives the last 10 years and 25 requests a day.

2. Run `bun run db:migrate`, then once `bun run macro seed-all`. Without `FRED_API_KEY` it skips the FRED and OECD series; set the key and run it again to add them.
3. Run `bun run local` here and `npm run dev` in `clients/website`, then open <http://127.0.0.1:3001/macro>.

Run `bun run worker` without the API or website for unattended updates. Stopping it keeps stored data; when restarted it claims overdue series. Use one worker per database: rate limits and cooldowns are per process. Each configured provider processes one series at a time, independently of other providers, features and alerts. FRED (including OECD via FRED) needs a key. Requests are spaced by at least 2 seconds for BIS/BLS and 1 second for the others. This does not enforce daily quotas.

Five consecutive HTTP 429, 5xx or transport failures after HTTP retries pause that provider for 15 minutes. The next due series probes recovery. Logs summarize results by provider once a minute and on pause.

The worker fetches each series when it is due. The **Fetch data** button asks for every series that was not fetched in the last hour. A series that a provider refuses is tried again later, and the worker prints the reason.

| Route                                                                                                           | Gives                                                                 |
| --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `GET /api/v1/macro/terminal/USA`                                                                                | Signals, ranges, theses and the state of the fetch                    |
| `GET /api/v1/macro/terminal/USA/history?code=&from=`                                                            | One indicator over time                                               |
| `GET /api/v1/macro/terminal/USA/yield-curve`                                                                    | Treasury yields now, 3 months ago and a year ago                      |
| `GET /api/v1/macro/terminal/USA/indicators`                                                                     | Every indicator in groups, with its previous and year-ago values      |
| `GET /api/v1/macro/policy-stance`                                                                               | Whether the data points to a hawkish or dovish Fed, and why           |
| `GET /api/v1/macro/stock-weather`                                                                               | Whether the economy helps or hurts US stocks, and why                 |
| `GET /api/v1/macro/sector-playbook`                                                                             | Sector returns against the market in each growth and inflation regime |
| `GET /api/v1/macro/release-reactions`                                                                           | How the S&P 500 moved on CPI, jobs and Fed days                       |
| `GET /api/v1/macro/valuation`                                                                                   | Whether US shares are cheap or expensive, and why                     |
| `GET /api/v1/macro/market-mood`                                                                                 | Fear or greed, and how many sectors take part                         |
| `GET /api/v1/macro/recent-changes?days=7`                                                                       | Indicators that got a new or revised value                            |
| `GET /api/v1/macro/market-weather/gold`, `/dollar`, `/oil` and `/crypto`                                        | Whether conditions help or hurt that market                           |
| `GET /api/v1/macro/market-weather/bonds`                                                                        | Whether the Fed, inflation and fear help or hurt Treasury prices      |
| `GET /api/v1/macro/auctions`                                                                                    | Coming Treasury note and bond auctions and how the latest ones went   |
| `GET /api/v1/macro/price-moves/fx`, `/energy` and `/crypto`                                                     | Latest prices with their changes over a day, month, quarter and year  |
| `GET /api/v1/equity/companies/AAPL`                                                                             | Yearly and quarterly figures, results days and filings of a company   |
| `GET /api/v1/equity/companies/AAPL/insider-trades`                                                              | What insiders bought and sold                                         |
| `GET /api/v1/equity/earnings?tickers=AAPL,MSFT`                                                                 | Last results day and the expected next one                            |
| `GET /api/v1/equity/funds` and `/equity/funds/<id>`                                                             | Followed funds and their latest holdings                              |
| `GET /api/v1/equity/prices?tickers=AAPL,MSFT`                                                                   | Last close, returns, averages and the 1-year range                    |
| `GET /api/v1/equity/screener`                                                                                   | Growth, margins, debt, valuation and price of the built-in companies  |
| `GET` and `PUT /api/v1/workspace/profile`                                                                       | The caller's watchlist, dashboard tiles, alerts and news choices      |
| `GET` and `POST /api/v1/workspace/trades`, `POST /workspace/trades/<id>/close`, `DELETE /workspace/trades/<id>` | The caller's trade journal                                            |
| `POST /api/v1/macro/terminal/USA/refresh`                                                                       | Fetches again                                                         |
| `GET /api/v1/macro/currencies`                                                                                  | Every currency with its strength score and the reasons                |
| `GET /api/v1/macro/currencies/USA/DEU`                                                                          | Two countries side by side with a verdict                             |
| `GET /api/v1/positioning`                                                                                       | CFTC futures positions per currency                                   |
| `GET /api/v1/news`                                                                                              | Releases of central banks and US agencies                             |

`LOCAL_ACCESS=true`, set by `bun run local`, opens these routes to this machine. Never set it on a server. `BLS_API_URL` changes the BLS address.

The ranges, leans and theses are texts in `src/modules/macro/application/common/constants`; the data decides which one applies now.

## Sign-in

The web app signs people in with Supabase and sends their access token as `Authorization: Bearer`. Set `SUPABASE_URL` to the project URL, and the API checks each token against the public keys of that project (`/auth/v1/.well-known/jwks.json`). The project must use asymmetric JWT signing keys; tokens signed with the legacy shared secret are refused. Without `SUPABASE_URL` and `LOCAL_ACCESS`, private routes refuse everyone.

## Currency strength

`domain/countries/constants/economy-metrics.ts` holds the measures and weights. Each economy gets a percentile per measure against the other currencies, and the score is their weighted average. An economy with data for less than 60% of the weight gets no score. Policy rates and inflation come from the BIS, yearly figures from the World Bank, and long yields and unemployment from the OECD through FRED.

## Fed reading and stock weather

`policy-stance.ts` and `stock-weather.ts` in `src/modules/macro/application/common/constants` hold the parts, thresholds and weights. Each part votes +1, 0 or -1, and the score is the weighted average from -100 to +100. With data for less than 60% of the weight there is no score. The Fed reading works with BIS, Treasury and BLS data; the stock weather, the sector playbook and the release reactions need `FRED_API_KEY`.

Sector returns come from the Kenneth R. French Data Library and Fed meeting dates from federalreserve.gov, both kept in memory. `KEN_FRENCH_URL` and `FEDERAL_RESERVE_URL` change the addresses. Dates of CPI and jobs reports come from FRED.

## Company data, valuation and mood

The `equity` module reads the SEC: company figures and filing dates from `data.sec.gov`, which answers any client. The full ticker list, insider reports and fund holdings come from `www.sec.gov`, which asks for a contact in the request. Set `SEC_USER_AGENT` to your app name and an email address to turn them on. Without it, about 40 large companies in `companies.ts` work and insider trades and fund holdings stay empty. The next results day is a guess: the same quarter's day last year plus 52 weeks.

Share prices come from Tiingo as daily closes. Set `TIINGO_API_KEY` to turn them on; without it prices, price alerts, open-trade results and price-based valuation stay empty. The free plan allows about 50 requests an hour and prices are kept for six hours, so the first screener load after a start uses most of an hour's allowance. Price to earnings uses the last fiscal year's earnings per share and is left empty after a share split until the next annual report.

`valuation.ts` and `market-mood.ts` are scored like the Fed reading. Valuation uses the Fed's quarterly accounts for all non-financial companies (`NCBEILQ027S`, `NFCPATAX`), not the S&P 500.

## Profile and trades

The `workspace` module stores one profile per caller and their trades. The caller is the `sub` of the Supabase token, or one fixed local owner with `LOCAL_ACCESS=true`. Alerts are evaluated by the website when a page opens; nothing is sent.

## Layout

```text
src/
  hosts/                     entry points that wire everything together
    api/  worker/  cli/
  modules/<module>/
    api/
      public/                the only way into the module from outside
      http/controllers/      one controller per resource
      workers/               background loops
    application/<aggregate>/
      commands/  queries/    one handler per use case, called through handleAsync
    application/common/      DTOs, mappers and outbound contracts of the module
    domain/<aggregates>/     root entity, repository contract, value objects, errors
    domain/shared/           types several aggregates use
    infrastructure/
      <module>.registration.ts   builds the module from its parts
      postgresql/<aggregate>/    schemas, queries, repositories
      <provider>/                external APIs
  platform/                  technical building blocks that know no module
  shared-kernel/             types every module may use
tests/                     mirrors the code it tests
```

Modules:

- `identity`: users, credentials and sign-in identities.
- `macro`: countries, indicators, series, observations, release events, computed features and currency strength.
- `news`: official RSS feeds, kept in memory for ten minutes.
- `positioning`: CFTC futures positions, kept in memory for six hours.

## Dependencies

```text
hosts -> api -> application -> domain -> shared-kernel
                     ^
          infrastructure, platform
```

- Domain knows no framework, database or other layer.
- Application depends on the domain and on contracts; infrastructure implements those contracts.
- Controllers, workers and the CLI call a module through `api/public`.
- Modules do not import each other's internals.

## A request

`GET /api/v1/macro/series/USA/CPI_HEADLINE`

1. `src/modules/macro/api/http/controllers/series.controller.ts` checks the input shape and calls the module.
2. `src/modules/macro/api/public/macro.module.ts` passes the call to one handler.
3. `src/modules/macro/application/series/queries/get-series.handler.ts` creates value objects, loads data and applies domain functions.
4. `src/modules/macro/infrastructure/postgresql/series/queries/series-history.query.ts` reads the database.
5. The controller answers with the envelope.

## Conventions

- **Replies:** `{ "data": ..., "error": null }`, or `{ "data": null, "error": { "code", "message" } }`.
- **Errors:** throw `new ErrorException(SeriesError.notFound)`. Catalogs live in `errors/<concept>.error.ts`, and the category sets the HTTP status.
- **Access:** every route declares `allowAnonymous`, `authenticated` or `hasPermission(...)`.
- **Reads and writes:** reads go through a `Query`; repositories load roots for a change and save them.
- **Time:** inject `Clock` instead of reading the system clock.
- **Async:** functions that return a promise end with `Async` and take an optional `AbortSignal`.

## Adding something

1. Domain: the entity, value objects and errors.
2. Application: request and response DTOs and one handler.
3. Infrastructure: the query or repository, then the registration.
4. `api/public`, then the controller or worker.
5. Tests, then `bun run typecheck`, `bun run test` and `bun run lint`.

`bokman add module <name> --aggregate <root>` creates a new module with these parts.
