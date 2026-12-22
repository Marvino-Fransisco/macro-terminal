import type { Factor } from "../api/types";

type ScoreMethodProps = { factors: Factor[] };

export function ScoreMethod({ factors }: ScoreMethodProps) {
  return (
    <details className="text-sm">
      <summary className="cursor-pointer font-medium">How the score works</summary>
      <div className="mt-3 flex max-w-3xl flex-col gap-3 text-muted-foreground">
        <p>
          Each economy is ranked from 0 to 100 against the others on every measure below, and the ranks are averaged by
          weight. A high rate alone is not enough: if inflation is higher still, the real rate pulls the score down.
        </p>
        <ul className="flex flex-col gap-1">
          {factors
            .filter(({ weight }) => weight > 0)
            .map(({ key, name, weight, reason }) => (
              <li key={key}>
                <strong className="font-semibold text-primary">
                  {name}, {weight}%.
                </strong>{" "}
                {reason}
              </li>
            ))}
        </ul>
        <p>
          The score describes the latest data, not the next move. Exchange rates already include what traders expect, so
          surprises matter more than levels. This is not financial advice.
        </p>
      </div>
    </details>
  );
}
