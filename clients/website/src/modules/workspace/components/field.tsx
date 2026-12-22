import { Label } from "bokman-ui/label";
import type { ReactNode } from "react";

type FieldProps = { id: string; label: string; children: ReactNode };

export function Field({ id, label, children }: FieldProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}
