import { Input } from "bokman-ui/input";
import { InputGroup } from "bokman-ui/input-group";
import { InputGroupAddon } from "bokman-ui/input-group-addon";
import { Label } from "bokman-ui/label";
import { Mail } from "lucide-react";

export function EmailField() {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="email">Email address</Label>
      <InputGroup className="px-3">
        <InputGroupAddon>
          <Mail size={17} aria-hidden="true" />
        </InputGroupAddon>
        <Input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          className="h-12 text-base"
          placeholder="you@example.com"
          required
        />
      </InputGroup>
    </div>
  );
}
