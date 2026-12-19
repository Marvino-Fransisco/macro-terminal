import { Card } from "bokman-ui/card";
import type { Thesis } from "../api/types";
import { formatReading } from "../lib/format";
import { ThesisBranch } from "./thesis-branch";

type ThesisCardProps = { thesis: Thesis };

export function ThesisCard({ thesis }: ThesisCardProps) {
  return (
    <Card size="lg" className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg">{thesis.title}</h2>
        <p className="text-sm text-muted-foreground">
          {thesis.drivers.map((reading) => `${reading.name} ${formatReading(reading)}`).join(" · ")}
        </p>
      </div>
      <ThesisBranch name="Thesis" text={thesis.claim} branch={thesis} />
      {thesis.antitheses.map((antithesis) => (
        <ThesisBranch
          key={antithesis.trigger}
          name="Antithesis"
          text={`${antithesis.trigger}: ${antithesis.outcome}`}
          branch={antithesis}
        />
      ))}
      <div className="flex flex-col gap-1 border-t pt-3 text-sm text-muted-foreground">
        <p>Watch: {thesis.watch}</p>
        <p>Past analog: {thesis.analog}</p>
      </div>
    </Card>
  );
}
