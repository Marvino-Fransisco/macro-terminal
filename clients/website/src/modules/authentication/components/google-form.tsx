import { continueWithGoogle } from "../api/actions";
import { AuthForm } from "./auth-form";

type GoogleFormProps = { next?: string };

export function GoogleForm({ next }: GoogleFormProps) {
  return (
    <div className="flex flex-col gap-5">
      <AuthForm action={continueWithGoogle} submit="Continue with Google" variant="outline" next={next} />
      <div className="flex items-center gap-3 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
        or use your email
      </div>
    </div>
  );
}
