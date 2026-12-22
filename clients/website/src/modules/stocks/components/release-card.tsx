import { Card } from "bokman-ui/card";
import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import type { Release } from "../api/types";
import { formatMove, outcomeLabel } from "../lib/format";

const RECENT = 6;

type ReleaseCardProps = { release: Release; typicalSize: number | null };

export function ReleaseCard({ release, typicalSize }: ReleaseCardProps) {
  const { name, measure, nextDate, reaction } = release;

  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h2>{name}</h2>
        <p className="text-muted-foreground">{nextDate ? `Next: ${nextDate}` : "Next date unknown"}</p>
      </div>
      {reaction ? (
        <>
          <p>
            The S&amp;P 500 moved {reaction.size.toFixed(2)}% on average, up or down
            {typicalSize !== null && `, against ${typicalSize.toFixed(2)}% on a normal day`}. It rose on{" "}
            {reaction.upShare}% of {reaction.count} days. Best: {formatMove(reaction.best.move)} on {reaction.best.date}
            . Worst: {formatMove(reaction.worst.move)} on {reaction.worst.date}.
          </p>
          <Table aria-label={`${name}: ${measure}`}>
            <thead>
              <TableRow>
                <TableHead>{measure}</TableHead>
                <TableHead>Days</TableHead>
                <TableHead>Average move</TableHead>
                <TableHead>Rose</TableHead>
              </TableRow>
            </thead>
            <TableBody>
              {reaction.outcomes.map(({ outcome, count, average, upShare }) => (
                <TableRow key={outcome}>
                  <TableCell>{outcomeLabel(outcome)}</TableCell>
                  <TableCell className="tabular-nums">{count}</TableCell>
                  <TableCell className="tabular-nums">{formatMove(average)}</TableCell>
                  <TableCell className="tabular-nums">{upShare}%</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <details className="text-sm">
            <summary className="cursor-pointer font-medium">Last {RECENT} times</summary>
            <ul className="mt-3 flex flex-col gap-1 tabular-nums">
              {reaction.moves.slice(0, RECENT).map(({ date, outcome, move }) => (
                <li key={date}>
                  {date}: {formatMove(move)}. {outcomeLabel(outcome)}.
                </li>
              ))}
            </ul>
          </details>
        </>
      ) : (
        <p className="text-muted-foreground">No past reactions yet. They need S&amp;P 500 prices from FRED.</p>
      )}
    </Card>
  );
}
