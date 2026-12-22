import { Alert } from "bokman-ui/alert";
import { toSafePath } from "@/lib/safe-path";
import { logIn } from "../api/actions";
import { AuthForm } from "../components/auth-form";
import { EmailField } from "../components/email-field";
import { FormHeader } from "../components/form-header";
import { GoogleForm } from "../components/google-form";
import { MainWrapper } from "../components/main-wrapper";
import { PasswordField } from "../components/password-field";
import { TextLink } from "../components/text-link";
import { LINK_FAILED } from "../lib/auth-messages";

type LoginViewProps = { next?: string; error?: string };

export function LoginView({ next, error }: LoginViewProps) {
  const target = toSafePath(next);

  return (
    <MainWrapper>
      <FormHeader>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Welcome back</h1>
        <p className="leading-relaxed text-muted">Log in to open the terminal.</p>
      </FormHeader>
      {error && <Alert variant="warning">{LINK_FAILED}</Alert>}
      <GoogleForm next={target} />
      <AuthForm action={logIn} submit="Log in" next={target}>
        <EmailField />
        <PasswordField />
        <p>
          <TextLink href="/forgot-password">Forgot your password?</TextLink>
        </p>
      </AuthForm>
      <p className="border-t pt-5 text-muted">
        Don&apos;t have an account? <TextLink href="/signup">Sign up</TextLink>
      </p>
    </MainWrapper>
  );
}
