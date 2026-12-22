import { Button } from "bokman-ui/button";
import { Card } from "bokman-ui/card";
import { Input } from "bokman-ui/input";
import { Field } from "@/modules/workspace";
import type { PositionInput } from "../lib/position";

const FIELDS = [
  { name: "account", label: "Account size, $", isRequired: true },
  { name: "risk", label: "Risk per trade, % of account", isRequired: true },
  { name: "entry", label: "Entry price", isRequired: true },
  { name: "stop", label: "Stop price", isRequired: true },
  { name: "target", label: "Target price (optional)", isRequired: false },
] as const;

type PositionFormProps = { input: PositionInput };

export function PositionForm({ input }: PositionFormProps) {
  return (
    <Card>
      <form
        action="/stocks/position-size"
        className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(5,1fr)_auto]"
      >
        {FIELDS.map(({ name, label, isRequired }) => (
          <Field key={name} id={`position-${name}`} label={label}>
            <Input
              id={`position-${name}`}
              name={name}
              type="number"
              step="any"
              min="0"
              defaultValue={input[name]}
              required={isRequired}
            />
          </Field>
        ))}
        <Button type="submit" size="xl">
          Work it out
        </Button>
      </form>
    </Card>
  );
}
