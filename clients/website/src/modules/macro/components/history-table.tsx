import type { Metric, Point } from "../api/types";
import { formatValue } from "../lib/format";

const ROWS = 24;

type HistoryTableProps = { metric: Metric; points: Point[] };

export function HistoryTable({ metric, points }: HistoryTableProps) {
  return (
    <details className="text-sm">
      <summary className="cursor-pointer font-medium">Latest values as a table</summary>
      <table className="mt-3 w-full max-w-sm">
        <thead className="text-left text-muted-foreground">
          <tr>
            <th className="py-1 font-medium">Date</th>
            <th className="py-1 text-right font-medium">{metric.name}</th>
          </tr>
        </thead>
        <tbody className="tabular-nums">
          {points
            .slice(-ROWS)
            .toReversed()
            .map((point) => (
              <tr key={point.periodDate} className="border-t">
                <td className="py-1">{point.periodDate}</td>
                <td className="py-1 text-right">{formatValue(point.value, metric)}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </details>
  );
}
