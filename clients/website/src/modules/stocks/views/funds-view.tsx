import { EmptyState } from "bokman-ui/empty-state";
import { cn } from "bokman-ui/util";
import Link from "next/link";
import { getFundHoldings, getFunds } from "../api/get-equity";
import { HoldingsTable } from "../components/holdings-table";
import { formatMoney } from "../lib/format";

type FundsViewProps = { fund?: string | undefined };

export async function FundsView({ fund }: FundsViewProps) {
  const funds = await getFunds();
  const current = funds.find(({ id }) => id === fund) ?? funds[0];
  const holdings = current ? await getFundHoldings(current.id).catch(() => null) : null;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>What big funds hold</h1>
        <p className="text-muted-foreground">
          Large US investors must list their stock holdings every quarter. This shows the latest list and what changed.
        </p>
      </div>
      <nav className="flex flex-wrap gap-1" aria-label="Fund">
        {funds.map(({ id, name }) => (
          <Link
            key={id}
            href={`/stocks/funds?${new URLSearchParams({ fund: id }).toString()}`}
            aria-current={id === current?.id ? "true" : undefined}
            className={cn("px-3 py-1.5 text-sm font-medium hover:bg-accent", id === current?.id && "bg-light")}
          >
            {name}
          </Link>
        ))}
      </nav>
      {current && (
        <div>
          <h2>{current.name}</h2>
          <p className="text-muted-foreground">
            {current.manager}
            {holdings?.reportedOn && `. Holdings on ${holdings.reportedOn}, published ${holdings.filedOn}.`}
          </p>
        </div>
      )}
      {holdings?.isAvailable ? (
        <>
          <p>
            {holdings.count} holdings worth {formatMoney(holdings.total)}.
            {holdings.comparedWith
              ? ` Changes are against ${holdings.comparedWith}.`
              : " The quarter before could not be read, so changes are not shown."}
          </p>
          <HoldingsTable key={current?.id} positions={holdings.positions} />
          {holdings.exits.length > 0 && (
            <section className="flex flex-col gap-2">
              <h2>Sold completely</h2>
              <ul className="flex flex-col gap-1 text-sm">
                {holdings.exits.map(({ issuer, cusip, value }) => (
                  <li key={cusip}>
                    {issuer}, worth {formatMoney(value)} the quarter before
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      ) : (
        <EmptyState
          title="Holdings cannot be read yet"
          description="The SEC asks for a contact in the request before it serves these files. Set SEC_USER_AGENT in the backend, for example your app name and an email address."
        />
      )}
      <p className="text-xs text-muted-foreground">
        From 13F filings at the SEC. They arrive up to 45 days after the quarter ends, cover only US-listed shares the
        fund owns outright, and leave out short positions, options, bonds and cash. A fund may have traded since. Not
        financial advice.
      </p>
    </div>
  );
}
