import { Badge } from "bokman-ui/badge";
import { EmptyState } from "bokman-ui/empty-state";
import { getSectorPlaybook } from "../api/get-sector-playbook";
import { RegimeTable } from "../components/regime-table";
import { formatMove } from "../lib/format";

const REGIMES: Record<string, string> = {
  Overheating: "Growth above 2% and core inflation above 2.5%",
  Goldilocks: "Growth above 2% and core inflation below 2.5%",
  Stagflation: "Growth below 2% and core inflation above 2.5%",
  Slowdown: "Growth below 2% and core inflation below 2.5%",
};

export async function SectorsView() {
  const { current, from, to, regimes } = await getSectorPlaybook();
  const isCurrent = (regime: number) => regime === current?.value;
  const ordered = regimes.toSorted((a, b) => Number(isCurrent(b.regime)) - Number(isCurrent(a.regime)));

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1>Sector playbook</h1>
        <p className="text-muted-foreground">
          Which kinds of companies did better or worse than the whole US market in each type of economy.
          {from && to && ` Based on monthly returns from ${from} to ${to}.`}
        </p>
      </div>
      {ordered.length > 0 ? (
        ordered.map((playbook) => (
          <section key={playbook.regime} className="flex flex-col gap-3">
            <div>
              <h2 className="flex flex-wrap items-center gap-3">
                {playbook.name}
                {isCurrent(playbook.regime) && <Badge>Now, as of {current?.periodDate}</Badge>}
              </h2>
              <p>{REGIMES[playbook.name]}</p>
              <p className="text-muted-foreground">
                {playbook.months} months in {playbook.episodes} separate periods. The market returned{" "}
                {formatMove(playbook.market)} a month.
              </p>
            </div>
            <RegimeTable playbook={playbook} />
          </section>
        ))
      ) : (
        <EmptyState
          title="No playbook yet"
          description="It needs GDP and core PCE from FRED to know which type of economy each month was in."
        />
      )}
      <p className="text-xs text-muted-foreground">
        Returns: Kenneth R. French Data Library, 12 industry portfolios. The type of economy uses today&apos;s revised
        data, which traders did not have at the time, so real results would have been harder to get. Past results do not
        predict future ones. Not financial advice.
      </p>
    </div>
  );
}
