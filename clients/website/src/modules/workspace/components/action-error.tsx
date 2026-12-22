import { Alert } from "bokman-ui/alert";
import { AlertDescription } from "bokman-ui/alert-description";
import { AlertTitle } from "bokman-ui/alert-title";

type ActionErrorProps = { error?: string | undefined };

export function ActionError({ error }: ActionErrorProps) {
  return error ? (
    <Alert variant="destructive" role="alert">
      <AlertTitle>That did not work</AlertTitle>
      <AlertDescription>{error}</AlertDescription>
    </Alert>
  ) : null;
}
