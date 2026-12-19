import { Card } from "bokman-ui/card";
import type { Signal } from "../api/types";
import { ToneBadge } from "./tone-badge";

type SignalMeaningProps = { signal: Signal };

export function SignalMeaning({ signal }: SignalMeaningProps) {
  return (
    <Card className="flex flex-col gap-3 text-sm">
      <p className="text-muted-foreground">{signal.formula}</p>
      <ul className="flex flex-col gap-3">
        {signal.bands.map((band) => (
          <li key={band.label} className="flex flex-col items-start gap-1">
            <span className="flex items-center gap-2">
              <ToneBadge tone={band.tone} label={band.label} />
              {signal.current?.label === band.label && <strong className="font-semibold">Now</strong>}
            </span>
            <span>{band.meaning}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
