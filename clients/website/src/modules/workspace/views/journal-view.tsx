import { EmptyState } from "bokman-ui/empty-state";
import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import { getPrices, PriceNotice } from "@/modules/prices";
import { getTrades } from "../api/get-trades";
import { ActionError } from "../components/action-error";
import { StatsTable } from "../components/stats-table";
import { TradeForm } from "../components/trade-form";
import { TradeRow } from "../components/trade-row";
import { summarizeTrades } from "../lib/journal";

const BACK = "/journal";
const DAY_LENGTH = 10;

type JournalViewProps = { error?: string | undefined };

export async function JournalView({ error }: JournalViewProps) {
  const trades = await getTrades();
  const open = [...new Set(trades.filter(({ exitPrice }) => exitPrice === null).map(({ symbol }) => symbol))];
  const { isConnected, prices } = await getPrices(open);
  const today = new Date().toISOString().slice(0, DAY_LENGTH);
  const overall = summarizeTrades(trades, () => "All closed trades");
  const byWeather = summarizeTrades(trades, ({ conditions }) => conditions?.weatherLabel);
  const byPolicy = summarizeTrades(trades, ({ conditions }) => conditions?.policyLabel);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>Trade journal</h1>
        <p className="text-muted-foreground">
          Log each trade. The Fed reading, the stock weather and the type of economy are saved with it, so you can see
          later in which conditions your trades worked.
        </p>
      </div>
      <ActionError error={error} />
      <TradeForm back={BACK} today={today} />
      {open.length > 0 && <PriceNotice isConnected={isConnected} />}
      {overall.length > 0 && (
        <section className="grid gap-6 xl:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h2>Results by stock weather at entry</h2>
            <StatsTable label="Results by stock weather" heading="Stock weather" stats={[...overall, ...byWeather]} />
          </div>
          <div className="flex flex-col gap-3">
            <h2>Results by Fed reading at entry</h2>
            <StatsTable label="Results by Fed reading" heading="Fed reading" stats={byPolicy} />
          </div>
        </section>
      )}
      {trades.length > 0 ? (
        <Table aria-label="Your trades">
          <thead>
            <TableRow>
              <TableHead>Trade</TableHead>
              <TableHead>Entry</TableHead>
              <TableHead>Exit</TableHead>
              <TableHead>Result</TableHead>
              <TableHead>Conditions at entry</TableHead>
              <TableHead>Why</TableHead>
              <TableHead aria-label="Delete" />
            </TableRow>
          </thead>
          <TableBody>
            {trades.map((trade) => (
              <TradeRow
                key={trade.id}
                trade={trade}
                back={BACK}
                today={today}
                price={prices.find(({ ticker }) => ticker === trade.symbol)}
              />
            ))}
          </TableBody>
        </Table>
      ) : (
        <EmptyState title="No trades yet" description="Log your first trade with the form above." />
      )}
      <p className="text-xs text-muted-foreground">
        Results are the price change from entry to exit, before fees and dividends. An open trade shows its result at
        the last daily close. A few trades prove nothing: look for patterns only after many.
      </p>
    </div>
  );
}
