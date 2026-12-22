import { Button } from "bokman-ui/button";
import { Input } from "bokman-ui/input";

type ActionButtonProps = {
  action: (form: FormData) => Promise<void>;
  fields: Record<string, string>;
  label: string;
  variant?: "solid" | "outline" | "ghost";
};

export function ActionButton({ action, fields, label, variant = "outline" }: ActionButtonProps) {
  return (
    <form action={action}>
      {Object.entries(fields).map(([name, value]) => (
        <Input key={name} type="hidden" name={name} value={value} readOnly />
      ))}
      <Button type="submit" variant={variant} size="lg">
        {label}
      </Button>
    </form>
  );
}
