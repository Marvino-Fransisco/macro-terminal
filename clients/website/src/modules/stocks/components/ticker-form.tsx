import { Button } from "bokman-ui/button";
import { Input } from "bokman-ui/input";
import { Field } from "@/modules/workspace";

type TickerFormProps = {
  action: string | ((form: FormData) => Promise<void>);
  name: string;
  submit: string;
  back?: string;
  maxLength?: number;
};

export function TickerForm({ action, name, submit, back, maxLength = 12 }: TickerFormProps) {
  return (
    <form action={action} className="flex max-w-md items-end gap-2">
      {back && <Input type="hidden" name="back" value={back} readOnly />}
      <Field id={`ticker-${name}`} label="Ticker">
        <Input id={`ticker-${name}`} name={name} placeholder="AAPL" maxLength={maxLength} required />
      </Field>
      <Button type="submit" size="xl">
        {submit}
      </Button>
    </form>
  );
}
