import { cn } from "bokman-ui/util";
import { stroke } from "../lib/curve-style";
import type { YieldCurveLine } from "../api/types";

const WIDTH = 720;
const HEIGHT = 300;
const LEFT = 48;
const RIGHT = 16;
const TOP = 16;
const BOTTOM = 32;
const STEP = 0.5;

type YieldCurveChartProps = { lines: YieldCurveLine[] };

export function YieldCurveChart({ lines }: YieldCurveChartProps) {
  const maturities = lines[0]?.points.map(({ maturity }) => maturity) ?? [];
  const values = lines.flatMap(({ points }) => points.map(({ value }) => value));
  const low = Math.floor(Math.min(...values) * 2) / 2;
  const high = Math.max(Math.ceil(Math.max(...values) * 2) / 2, low + 1);

  const x = (maturity: string) =>
    LEFT + (maturities.indexOf(maturity) * (WIDTH - LEFT - RIGHT)) / Math.max(maturities.length - 1, 1);

  const y = (value: number) => TOP + ((high - value) * (HEIGHT - TOP - BOTTOM)) / (high - low);
  const ticks = Array.from({ length: Math.round((high - low) / STEP) + 1 }, (_, index) => low + index * STEP);

  return (
    <figure className="flex flex-col gap-3">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label="US Treasury yield by maturity" className="w-full">
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={LEFT} x2={WIDTH - RIGHT} y1={y(tick)} y2={y(tick)} className="stroke-border" />
            <text x={LEFT - 8} y={y(tick) + 4} textAnchor="end" className="fill-muted text-xs">
              {tick.toFixed(1)}%
            </text>
          </g>
        ))}
        {maturities.map((maturity) => (
          <text key={maturity} x={x(maturity)} y={HEIGHT - 8} textAnchor="middle" className="fill-muted text-xs">
            {maturity}
          </text>
        ))}
        {lines.map(({ name, points }, index) => (
          <g key={name} className={stroke(index)}>
            <polyline
              fill="none"
              strokeWidth={2}
              points={points.map(({ maturity, value }) => `${x(maturity)},${y(value)}`).join(" ")}
            />
            {index === 0 &&
              points.map(({ maturity, value }) => (
                <circle key={maturity} cx={x(maturity)} cy={y(value)} r={3} className="fill-info">
                  <title>{`${maturity}: ${value.toFixed(2)}%`}</title>
                </circle>
              ))}
          </g>
        ))}
      </svg>
      <figcaption className="flex flex-wrap gap-4 text-sm">
        {lines.map(({ name, asOf }, index) => (
          <span key={name} className="flex items-center gap-2">
            <svg viewBox="0 0 24 4" className={cn("h-1 w-6", stroke(index))} aria-hidden="true">
              <line x1="0" x2="24" y1="2" y2="2" strokeWidth={3} />
            </svg>
            {name} ({asOf})
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
