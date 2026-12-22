import { Card } from "bokman-ui/card";
import { EmptyState } from "bokman-ui/empty-state";
import { Stat } from "bokman-ui/stat";
import { StatDescription } from "bokman-ui/stat-description";
import { StatLabel } from "bokman-ui/stat-label";
import { StatValue } from "bokman-ui/stat-value";
import { PositionForm } from "../components/position-form";
import { formatCount, formatMoney, formatShare } from "../lib/format";
import { planPosition, type PositionInput } from "../lib/position";

type PositionSizeViewProps = PositionInput;

export function PositionSizeView(input: PositionSizeViewProps) {
  const plan = planPosition(input);
  const hasInput = Object.values(input).some(Boolean);

  const stats = plan
    ? [
        {
          label: plan.isLong ? "Shares to buy" : "Shares to sell short",
          value: formatCount(plan.shares),
          description: `You lose ${formatMoney(plan.riskPerShare)} per share if the stop is hit`,
        },
        {
          label: "Position size",
          value: formatMoney(plan.cost),
          description: `${formatShare(plan.accountShare)} of the account`,
        },
        {
          label: "Loss at the stop",
          value: formatMoney(plan.loss),
          description: "Before fees, and more if the price gaps past the stop",
        },
        {
          label: "Gain at the target",
          value: formatMoney(plan.gain),
          description:
            plan.rewardToRisk === null
              ? "Add a target price to see it"
              : `${plan.rewardToRisk.toFixed(1)} times the risk`,
        },
      ]
    : [];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>Position size</h1>
        <p className="text-muted-foreground">
          How many shares to trade so that a hit stop costs only the share of the account you chose. A stop below the
          entry means a long trade, a stop above it a short one.
        </p>
      </div>
      <PositionForm input={input} />
      {plan ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ label, value, description }) => (
            <Card key={label}>
              <Stat>
                <StatLabel>{label}</StatLabel>
                <StatValue>{value}</StatValue>
                <StatDescription>{description}</StatDescription>
              </Stat>
            </Card>
          ))}
        </div>
      ) : (
        hasInput && (
          <EmptyState
            title="These numbers do not work"
            description="Fill in the first four boxes with numbers above zero, and use a stop that differs from the entry."
          />
        )
      )}
      <p className="text-xs text-muted-foreground">
        Many traders risk 1% or less of the account on one trade. The share count is rounded down. Not financial advice.
      </p>
    </div>
  );
}
