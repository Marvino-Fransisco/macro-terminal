"use client";

import { Button } from "bokman-ui/button";
import { ChartBrush, type ChartBrushRange } from "bokman-ui/chart-brush";
import { LineChart, type LineChartSeries } from "bokman-ui/line-chart";
import { ChartNoAxesCombined } from "lucide-react";
import { useState } from "react";

type CountrySeries = LineChartSeries & { isQuote: boolean };
type RateChartProps = { yields: CountrySeries[]; rates: CountrySeries[] };

export function RateChart({ yields, rates }: RateChartProps) {
  const [policy, setPolicy] = useState(!yields.length);
  const [range, setRange] = useState<ChartBrushRange>();
  const series = policy ? rates : yields;
  const points = series[0]?.points ?? [];
  const label = policy ? "Central bank rates" : "10-year government yields";

  return (
    <section className="min-w-0 border bg-base">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <ChartNoAxesCombined size={16} className="text-success" /> {label}
        </h2>
        {yields.length && rates.length ? (
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setRange(undefined);
              setPolicy(!policy);
            }}
          >
            {policy ? "Show 10Y yields" : "Show policy rates"}
          </Button>
        ) : (
          <span className="font-mono text-xs text-muted">5Y HISTORY</span>
        )}
      </div>
      <div className="space-y-3 p-3 font-mono text-xs">
        {series.length ? (
          <>
            <LineChart
              className={series[0]?.isQuote ? "fx-history fx-quote" : "fx-history"}
              label={label}
              series={series}
              area
              range={range}
              formatValue={(value) => `${value.toFixed(2)}%`}
            />
            {points.length > 2 && (
              <ChartBrush
                key={label}
                label={`${label} date range`}
                points={points}
                range={range}
                onRangeChange={setRange}
              />
            )}
          </>
        ) : (
          <p className="p-4 text-muted">No bond yield or policy rate history is available for this selection.</p>
        )}
      </div>
    </section>
  );
}
