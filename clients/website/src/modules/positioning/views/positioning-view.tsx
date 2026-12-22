import { getPositions } from "../api/get-positions";
import { PositionCard } from "../components/position-card";

export async function PositioningView() {
  const positions = await getPositions();

  return (
    <div className="flex flex-col gap-6">
      <div className="max-w-3xl">
        <h1>Trader positioning</h1>
        <p className="text-muted-foreground">
          Who is betting on which currency in US futures
          {positions[0] && `, as of ${positions[0].reportDate}`}. Above zero, the group holds more bets that the
          currency rises than falls. When a bet is crowded, bad news can push many traders out at once.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {positions.map((position) => (
          <PositionCard key={position.currency} position={position} />
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Source: CFTC, Traders in Financial Futures. Counted on Tuesday and published on Friday.
      </p>
    </div>
  );
}
