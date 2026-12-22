import { Button } from "bokman-ui/button";
import { Card } from "bokman-ui/card";
import { Input } from "bokman-ui/input";
import { NativeOption } from "bokman-ui/native-option";
import { NativeOptionGroup } from "bokman-ui/native-option-group";
import { NativeSelect } from "bokman-ui/native-select";
import { addAlert } from "../api/actions";
import type { Reading } from "../api/types";
import { Field } from "./field";

type AlertFormProps = { readings: Reading[]; back: string };

export function AlertForm({ readings, back }: AlertFormProps) {
  const groups = [...new Set(readings.map(({ group }) => group))];

  return (
    <Card>
      <form action={addAlert} className="grid items-end gap-3 md:grid-cols-[2fr_1fr_1fr_2fr_auto]">
        <Input type="hidden" name="back" value={back} readOnly />
        <Field id="alert-target" label="Number to watch">
          <NativeSelect id="alert-target" name="target" required>
            {groups.map((group) => (
              <NativeOptionGroup key={group} label={group}>
                {readings
                  .filter((reading) => reading.group === group)
                  .map(({ target, name }) => (
                    <NativeOption key={target} value={target}>
                      {name}
                    </NativeOption>
                  ))}
              </NativeOptionGroup>
            ))}
          </NativeSelect>
        </Field>
        <Field id="alert-direction" label="Tell me when it is">
          <NativeSelect id="alert-direction" name="direction">
            <NativeOption value="above">At or above</NativeOption>
            <NativeOption value="below">At or below</NativeOption>
          </NativeSelect>
        </Field>
        <Field id="alert-threshold" label="Level">
          <Input id="alert-threshold" name="threshold" type="number" step="any" required />
        </Field>
        <Field id="alert-note" label="Note to yourself (optional)">
          <Input id="alert-note" name="note" maxLength={200} />
        </Field>
        <Button type="submit" size="xl">
          Add alert
        </Button>
      </form>
    </Card>
  );
}
