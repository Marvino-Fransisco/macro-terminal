import { Button } from "bokman-ui/button";
import { Card } from "bokman-ui/card";
import { Input } from "bokman-ui/input";
import { NativeOption } from "bokman-ui/native-option";
import { NativeSelect } from "bokman-ui/native-select";
import { Field } from "@/modules/workspace";
import { SORTS, type ScreenerFilter } from "../lib/screener";

type ScreenerFormProps = { filter: ScreenerFilter; isPriced: boolean };

export function ScreenerForm({ filter, isPriced }: ScreenerFormProps) {
  return (
    <Card>
      <form
        action="/stocks/screener"
        className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_2fr_auto]"
      >
        <Field id="screen-growth" label="Revenue growth at least, %">
          <Input id="screen-growth" name="growth" type="number" step="any" defaultValue={filter.growth} />
        </Field>
        <Field id="screen-margin" label="Net margin at least, %">
          <Input id="screen-margin" name="margin" type="number" step="any" defaultValue={filter.margin} />
        </Field>
        <Field id="screen-earnings" label="Price to earnings at most">
          <Input
            id="screen-earnings"
            name="earnings"
            type="number"
            step="any"
            min="0"
            defaultValue={filter.earnings}
            disabled={!isPriced}
          />
        </Field>
        <Field id="screen-trend" label="Price trend">
          <NativeSelect id="screen-trend" name="trend" defaultValue={filter.trend ?? ""} disabled={!isPriced}>
            <NativeOption value="">Any</NativeOption>
            <NativeOption value="up">Above 200-day average</NativeOption>
          </NativeSelect>
        </Field>
        <Field id="screen-sort" label="Order by">
          <NativeSelect id="screen-sort" name="sort" defaultValue={filter.sort ?? SORTS[0].key}>
            {SORTS.map(({ key, label }) => (
              <NativeOption key={key} value={key}>
                {label}
              </NativeOption>
            ))}
          </NativeSelect>
        </Field>
        <Button type="submit" size="xl">
          Screen
        </Button>
      </form>
    </Card>
  );
}
