"use client";

import { Button } from "bokman-ui/button";
import { Input } from "bokman-ui/input";
import { startTransition, useActionState, type ReactNode } from "react";
import type { AuthAction, AuthState } from "../api/types";
import { AuthMessage } from "./auth-message";

const IDLE: AuthState = { status: "idle", message: "" };

type AuthFormProps = {
  action: AuthAction;
  submit: ReactNode;
  variant?: "solid" | "outline";
  next?: string;
  children?: ReactNode;
};

export function AuthForm({ action, submit, variant = "solid", next, children }: AuthFormProps) {
  const [state, run, isPending] = useActionState(action, IDLE);

  return (
    <form
      action={run}
      onSubmit={(event) => {
        event.preventDefault();

        const data = new FormData(event.currentTarget);

        startTransition(() => run(data));
      }}
      className="flex flex-col gap-4"
    >
      {next && <Input type="hidden" name="next" value={next} />}
      {children}
      <AuthMessage state={state} />
      <Button type="submit" variant={variant} disabled={isPending} className="h-12 gap-2 font-semibold">
        {isPending ? "One moment" : submit}
      </Button>
    </form>
  );
}
