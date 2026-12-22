import { Card } from "bokman-ui/card";
import type { YieldCurveLine } from "../api/types";
import { describeMove } from "../lib/curve-shape";

const signed = (value: number) => `${value > 0 ? "+" : ""}${value.toFixed(2)} pts`;

type CurveMoveCardProps = { latest: YieldCurveLine; earlier: YieldCurveLine | undefined };

export function CurveMoveCard({ latest, earlier }: CurveMoveCardProps) {
  const move = describeMove(latest, earlier);

  if (!move || !earlier) {
    return null;
  }

  return (
    <Card className="flex flex-col gap-2">
      <h2>Since {earlier.name.toLowerCase()}</h2>
      <p>
        <strong className="font-semibold">{move.title}.</strong> {move.meaning}
      </p>
      <p className="text-sm text-muted-foreground">
        2-year yield {signed(move.short)}, 10-year yield {signed(move.long)}.
      </p>
    </Card>
  );
}
