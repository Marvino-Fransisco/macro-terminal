import { Progress } from "bokman-ui/progress";

type ScoreBarProps = { name: string; score: number | null };

export function ScoreBar({ name, score }: ScoreBarProps) {
  if (score === null) {
    return <span className="text-muted-foreground">Not enough data</span>;
  }

  return (
    <div className="flex min-w-32 items-center gap-3">
      <strong className="w-8 text-right font-semibold tabular-nums">{score}</strong>
      <Progress value={score} label={`${name} strength, 0 to 100`} className="flex-1" />
    </div>
  );
}
