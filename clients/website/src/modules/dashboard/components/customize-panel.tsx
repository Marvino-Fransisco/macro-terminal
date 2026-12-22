import { Button } from "bokman-ui/button";
import { Input } from "bokman-ui/input";
import type { IndicatorGroup } from "@/modules/macro";
import { Field, GAUGE_PREFIX, PinButton, togglePin, type Pin, type Reading } from "@/modules/workspace";

type CustomizePanelProps = { pins: Pin[]; scores: Reading[]; groups: IndicatorGroup[]; back: string };

export function CustomizePanel({ pins, scores, groups, back }: CustomizePanelProps) {
  return (
    <details className="border p-4">
      <summary className="cursor-pointer font-medium">Choose what is on your dashboard</summary>
      <div className="mt-4 flex flex-col gap-6">
        <section className="flex flex-col gap-2">
          <h3>A price chart</h3>
          <form action={togglePin} className="flex max-w-md items-end gap-2">
            <Input type="hidden" name="back" value={back} readOnly />
            <Input type="hidden" name="kind" value="chart" readOnly />
            <Field id="pin-chart" label="Ticker">
              <Input id="pin-chart" name="reference" placeholder="AAPL" maxLength={12} required />
            </Field>
            <Button type="submit" size="xl">
              Add chart
            </Button>
          </form>
        </section>
        <section className="flex flex-col gap-2">
          <h3>Scores</h3>
          <ul className="flex flex-col gap-2">
            {scores.map(({ target, name }) => (
              <li key={target} className="flex flex-wrap items-center justify-between gap-2">
                {name}
                <PinButton
                  pin={{ kind: "gauge", reference: target.slice(GAUGE_PREFIX.length) }}
                  pins={pins}
                  back={back}
                />
              </li>
            ))}
          </ul>
        </section>
        {groups.map(({ name: group, indicators }) => (
          <section key={group} className="flex flex-col gap-2">
            <h3>{group}</h3>
            <ul className="flex flex-col gap-2">
              {indicators.map(({ code, name }) => (
                <li key={code} className="flex flex-wrap items-center justify-between gap-2">
                  {name}
                  <PinButton pin={{ kind: "indicator", reference: code }} pins={pins} back={back} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </details>
  );
}
