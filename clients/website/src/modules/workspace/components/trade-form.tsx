import { Button } from "bokman-ui/button";
import { Card } from "bokman-ui/card";
import { Input } from "bokman-ui/input";
import { NativeOption } from "bokman-ui/native-option";
import { NativeSelect } from "bokman-ui/native-select";
import { openTrade } from "../api/actions";
import { Field } from "./field";

type TradeFormProps = { back: string; today: string };

export function TradeForm({ back, today }: TradeFormProps) {
  return (
    <Card>
      <form
        action={openTrade}
        className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_1fr_2fr_auto]"
      >
        <Input type="hidden" name="back" value={back} readOnly />
        <Field id="trade-symbol" label="Ticker">
          <Input id="trade-symbol" name="symbol" placeholder="AAPL" maxLength={12} required />
        </Field>
        <Field id="trade-side" label="Side">
          <NativeSelect id="trade-side" name="side">
            <NativeOption value="long">Long (buy)</NativeOption>
            <NativeOption value="short">Short (sell)</NativeOption>
          </NativeSelect>
        </Field>
        <Field id="trade-quantity" label="Shares">
          <Input id="trade-quantity" name="quantity" type="number" step="any" min="0" required />
        </Field>
        <Field id="trade-price" label="Entry price">
          <Input id="trade-price" name="entryPrice" type="number" step="any" min="0" required />
        </Field>
        <Field id="trade-day" label="Entry day">
          <Input id="trade-day" name="enteredOn" type="date" defaultValue={today} required />
        </Field>
        <Field id="trade-note" label="Why (optional)">
          <Input id="trade-note" name="note" maxLength={500} />
        </Field>
        <Button type="submit" size="xl">
          Log trade
        </Button>
      </form>
    </Card>
  );
}
