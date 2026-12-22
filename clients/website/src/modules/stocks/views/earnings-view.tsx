import { EmptyState } from "bokman-ui/empty-state";
import Link from "next/link";
import { getProfile } from "@/modules/workspace";
import { getEarnings } from "../api/get-equity";
import { EarningsTable } from "../components/earnings-table";
import { byNextResults } from "../lib/earnings";

export async function EarningsView() {
  const { watchlist } = await getProfile();
  const rows = byNextResults(await getEarnings(watchlist));

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>Results calendar</h1>
        <p className="text-muted-foreground">
          When the companies on your watchlist last reported, and about when they report next. Prices often jump on
          these days.
        </p>
      </div>
      {rows.length > 0 ? (
        <EarningsTable rows={rows} />
      ) : (
        <EmptyState
          title="No companies to show"
          description="The calendar follows your watchlist."
          action={
            <Link href="/watchlist" className="underline underline-offset-4">
              Add tickers to your watchlist
            </Link>
          }
        />
      )}
      <p className="text-xs text-muted-foreground">
        Past days are the dates of each company&apos;s results announcement filed with the SEC. The next day is a guess:
        the same quarter&apos;s date last year plus 52 weeks. Companies confirm the real day a few weeks ahead, so check
        their investor page before you trade around it.
      </p>
    </div>
  );
}
