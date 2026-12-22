import { Alert } from "bokman-ui/alert";
import type { AuthState } from "../api/types";

type AuthMessageProps = { state: AuthState };

export function AuthMessage({ state: { status, message } }: AuthMessageProps) {
  return (
    <div aria-live="polite">
      {status !== "idle" && <Alert variant={status === "error" ? "destructive" : "success"}>{message}</Alert>}
    </div>
  );
}
