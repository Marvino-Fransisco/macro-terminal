import { cn } from "bokman-ui/util";
import type { CSSProperties } from "react";
import type { Tone } from "../api/types";
import { formatSigned } from "../lib/format";

const COLORS = {
  good: "bg-current text-success",
  bad: "bg-current text-error",
  neutral: "bg-current text-confirmation",
};

const LIMIT = 100;
const MINIMUM = -LIMIT;

type ScoreMeterProps = { score: number; tone: Tone; label: string };

export function ScoreMeter({ score, tone, label }: ScoreMeterProps) {
  const position = (score + LIMIT) / 2;

  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={MINIMUM}
      aria-valuemax={LIMIT}
      aria-valuenow={score}
      className="flex flex-col gap-1 font-mono tabular-nums"
    >
      <strong className="text-2xl">{formatSigned(score, { unit: "", decimals: 0 })}</strong>
      <div className="relative h-2 bg-light">
        <div
          className={cn("absolute inset-y-0 left-(--start) w-(--length)", COLORS[tone])}
          style={{ "--start": `${Math.min(position, 50)}%`, "--length": `${Math.abs(score) / 2}%` } as CSSProperties}
        />
        <span className="absolute -inset-y-0.5 left-1/2 w-px bg-primary" />
      </div>
      <div className="flex justify-between text-[10px] text-muted">
        <span>−100</span>
        <span>0</span>
        <span>+100</span>
      </div>
    </div>
  );
}
