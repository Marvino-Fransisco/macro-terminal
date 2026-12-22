import { Card } from "bokman-ui/card";
import { Sparkline } from "bokman-ui/sparkline";
import Link from "next/link";
import { formatSigned, formatValue, metricPath, type IndicatorReading } from "@/modules/macro";

type IndicatorTileProps = { indicator: IndicatorReading };

export function IndicatorTile({ indicator }: IndicatorTileProps) {
  const { code, name, latest, previous, trend, unit, decimals } = indicator;

  return (
    <Card className="flex h-full flex-col gap-2">
      <Link href={metricPath(code)} className="text-sm font-medium underline-offset-4 hover:underline">
        {name}
      </Link>
      <strong className="text-2xl font-semibold tabular-nums">
        {latest ? formatValue(latest.value, indicator) : "No data"}
      </strong>
      <p className="text-sm text-muted-foreground tabular-nums">
        {latest?.periodDate}
        {latest &&
          previous &&
          `, ${formatSigned(latest.value - previous.value, { unit: unit === "%" ? "pts" : unit, decimals })} from before`}
      </p>
      {trend.length > 1 && <Sparkline label={name} data={trend.map(({ value }) => value)} />}
    </Card>
  );
}
