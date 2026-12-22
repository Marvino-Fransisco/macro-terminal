import { Badge } from "bokman-ui/badge";
import { Card } from "bokman-ui/card";
import { Sparkline } from "bokman-ui/sparkline";
import { Stat } from "bokman-ui/stat";
import { StatDescription } from "bokman-ui/stat-description";
import { StatLabel } from "bokman-ui/stat-label";
import { StatValue } from "bokman-ui/stat-value";
import type { Position } from "../api/types";
import { describeCrowding, formatContracts, isCrowded } from "../lib/crowding";

type PositionCardProps = { position: Position };

export function PositionCard({ position: { currency, name, leveraged, assetManagers, history } }: PositionCardProps) {
  return (
    <Card className="flex flex-col gap-3">
      <Stat>
        <StatLabel>
          {currency} · {name}
        </StatLabel>
        <StatValue>{formatContracts(leveraged.net)}</StatValue>
        <StatDescription>
          Hedge funds, net contracts
          {leveraged.change !== null && ` (${formatContracts(leveraged.change)} this week)`}
        </StatDescription>
      </Stat>
      <Sparkline
        data={history.map(({ net }) => net)}
        label={`Net hedge fund contracts in ${name} over a year`}
        className="h-12 w-full"
      />
      <Badge variant={isCrowded(leveraged.index) ? "warning" : "neutral"} className="self-start">
        {describeCrowding(leveraged.index)}
      </Badge>
      <p className="text-muted-foreground">
        Asset managers: {formatContracts(assetManagers.net)}
        {assetManagers.change !== null && ` (${formatContracts(assetManagers.change)} this week)`}
      </p>
    </Card>
  );
}
