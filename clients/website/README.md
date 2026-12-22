# Macro Terminal website

Next.js with [bokman](../../../bokman) rules and the `bokman-ui` components.

| Command | Use |
| --- | --- |
| `npm run dev` | The site on <http://127.0.0.1:3001> |
| `npm run build` | Production build |
| `bokman check` | Rules, types and format |

Start the API first with `bun run local` in `servers/backend`; its README has the first-time steps. `API_URL` changes the API address, default `http://127.0.0.1:3000/api/v1`.

## Accounts

People sign up with Google or with email and a password through Supabase. Set these in `.env`:

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | The project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | The publishable key, never the secret key |

Then, in the Supabase dashboard:

1. Authentication → URL Configuration: add `http://127.0.0.1:3001/auth/callback**` to the redirect URLs, and the same path on the public domain later.
2. Authentication → Providers → Google: switch it on with a client ID and secret from Google Cloud. In Google Cloud, the authorized redirect URI is `https://<project>.supabase.co/auth/v1/callback`.
3. Project settings → JWT keys: use asymmetric signing keys.

Without the two variables the terminal is open, which only works with an API started by `bun run local`.

## Pages

| Page | Shows |
| --- | --- |
| `/today` | The four scores, triggered alerts, what changed and what is coming |
| `/dashboard` | The scores, indicators and charts the user pinned |
| `/watchlist` | The user's tickers with prices and results days |
| `/alerts` | Levels the user wants to be told about |
| `/journal` | Trades with the macro readings at entry |
| `/guide` | How to read the scores and the main numbers |
| `/macro` | The 12 signals and where each indicator may go next |
| `/macro/<code>` | One indicator over time with its ranges |
| `/macro/indicators` | Every US indicator by group, with its change and a small chart |
| `/macro/fed` | Whether the data points to a hawkish or dovish Fed |
| `/macro/scenarios` | Theses and antitheses per market |
| `/yield-curve` | US Treasury yields now, 3 months ago and a year ago |
| `/stocks` | Whether the economy helps or hurts US stocks, and a heat map |
| `/stocks/sectors` | Which sectors beat the market in each type of economy |
| `/stocks/releases` | How the S&P 500 moved on CPI, jobs and Fed days |
| `/stocks/valuation` | Whether US shares are cheap or expensive |
| `/stocks/mood` | Fear or greed, sector breadth and the day's movers |
| `/stocks/company?ticker=AAPL` | A company's figures, results days, insider trades and filings |
| `/stocks/earnings` | Results days of the watchlist |
| `/stocks/funds` | What large funds hold and what they changed |
| `/bonds` | Whether conditions help or hurt Treasury prices, with coming auctions and their results |
| `/commodities` | Whether demand and the dollar help or hurt oil, with energy prices |
| `/crypto` | Whether money conditions help or hurt bitcoin, with coin prices |
| `/gold` | Whether rates, the dollar and fear help or hurt gold, with the price chart |
| `/dollar` | The same for the dollar, with daily exchange rates |
| `/stocks/screener` | Filter the built-in companies by growth, profit, valuation and trend |
| `/stocks/position-size` | Shares to trade for a chosen risk, entry and stop |
| `/currencies` | Currency strength, widest gaps and interest rate gaps |
| `/currencies/compare?base=USA&quote=DEU` | Any two countries side by side, with a TradingView chart |
| `/central-banks` | Policy rates and their direction |
| `/positioning` | How futures traders are positioned |
| `/markets` | TradingView charts and today's currency moves |
| `/calendar` | TradingView economic calendar |
| `/news` | Official releases and TradingView headlines, filtered by the user's sources and topics |
