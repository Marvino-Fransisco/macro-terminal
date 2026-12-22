import { signUp } from "../api/actions";
import { AuthForm } from "../components/auth-form";
import { EmailField } from "../components/email-field";
import { FormHeader } from "../components/form-header";
import { GoogleForm } from "../components/google-form";
import { MainWrapper } from "../components/main-wrapper";
import { PasswordField } from "../components/password-field";
import { TextLink } from "../components/text-link";

export function SignUpView() {
  return (
    <MainWrapper>
      <FormHeader>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Create your free account</h1>
        <p className="leading-relaxed text-muted">
          Compare economies, follow central banks and see what supports each currency.
        </p>
      </FormHeader>
      <GoogleForm />
      <AuthForm action={signUp} submit="Create account">
        <EmailField />
        <PasswordField isNew />
      </AuthForm>
      <p className="border-t pt-5 text-muted">
        Already have an account? <TextLink href="/login">Log in</TextLink>
      </p>
    </MainWrapper>
  );
}
