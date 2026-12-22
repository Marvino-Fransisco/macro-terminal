import { Label } from "bokman-ui/label";
import { PasswordInput } from "bokman-ui/password-input";

type PasswordFieldProps = { label?: string; isNew?: boolean };

export function PasswordField({ label = "Password", isNew = false }: PasswordFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="password">{label}</Label>
      <PasswordInput
        id="password"
        name="password"
        autoComplete={isNew ? "new-password" : "current-password"}
        minLength={isNew ? 8 : undefined}
        aria-describedby={isNew ? "password-rule" : undefined}
        className="h-12 text-base"
        required
      />
      {isNew && (
        <span id="password-rule" className="text-xs text-muted-foreground">
          At least 8 characters
        </span>
      )}
    </div>
  );
}
