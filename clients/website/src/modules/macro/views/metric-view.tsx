import { Card } from "bokman-ui/card";
import { notFound } from "next/navigation";
import { getIndicators } from "../api/get-indicators";
import { getMetricHistory } from "../api/get-metric-history";
import { getTerminal } from "../api/get-terminal";
import type { MetricHistory } from "../api/types";
import { BranchList } from "../components/branch-list";
import { HistoryTable } from "../components/history-table";
import { MetricChart } from "../components/metric-chart";
import { RangeLinks } from "../components/range-links";
import { SignalMeaning } from "../components/signal-meaning";
import { outlookBands, signalBands } from "../lib/chart-bands";
import { formatReading, metricPath } from "../lib/format";
import { rangeStart, toRange } from "../lib/ranges";

type MetricViewProps = { code: string; range?: string };

const toSeries = ({ metric, observations }: MetricHistory) => ({
  name: metric.name,
  points: observations.map(({ periodDate, value }) => ({ date: periodDate, value })),
});

export async function MetricView({ code, range }: MetricViewProps) {
  const { signals, outlooks } = await getTerminal();
  const signal = signals.find(({ reading }) => reading.code === code);
  const outlook = outlooks.find(({ reading }) => reading.code === code);
  const known = signal?.reading ?? outlook?.reading;
  const groups = known ? [] : await getIndicators();
  const indicator = groups.flatMap(({ indicators }) => indicators).find((item) => item.code === code);
  const reading = known ?? indicator;

  if (!reading) {
    notFound();
  }

  const current = toRange(range);
  const from = rangeStart(current, new Date());
  const codes = [code, ...(signal?.compare ? [signal.compare.code] : [])];
  const histories = await Promise.all(codes.map((item) => getMetricHistory(item, from)));
  const bands = [...(signal ? signalBands(signal) : []), ...(outlook ? outlookBands(outlook) : [])];

  return (
    <div className="flex flex-col gap-6 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1>{outlook?.name ?? reading.name}</h1>
          <p className="text-muted-foreground">
            {formatReading(reading)}
            {reading.latest && ` on ${reading.latest.periodDate}`}
          </p>
        </div>
        <RangeLinks path={metricPath(code)} current={current} />
      </div>
      <Card>
        <MetricChart
          key={`${code}:${current}`}
          label={reading.name}
          unit={reading.unit}
          decimals={reading.decimals}
          series={histories.map(toSeries)}
          bands={bands}
        />
      </Card>
      {indicator && <p>{indicator.meaning}</p>}
      {signal && <SignalMeaning signal={signal} />}
      {outlook && (
        <Card className="flex flex-col gap-3">
          <BranchList outlook={outlook} />
          <p className="text-sm text-muted-foreground">{outlook.reason}</p>
        </Card>
      )}
      <HistoryTable key={`${code}:${current}`} metric={reading} points={histories[0]?.observations ?? []} />
    </div>
  );
}
