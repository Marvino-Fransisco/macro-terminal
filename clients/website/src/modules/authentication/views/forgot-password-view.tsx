import { sendResetLink } from "../api/actions";
import { AuthForm } from "../components/auth-form";
import { EmailField } from "../components/email-field";
import { FormHeader } from "../components/form-header";
import { MainWrapper } from "../components/main-wrapper";
import { TextLink } from "../components/text-link";

export function ForgotPasswordView() {
  return (
    <MainWrapper>
      <FormHeader>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Reset your password</h1>
        <p className="leading-relaxed text-muted">We will email you a link. Open it in this browser.</p>
      </FormHeader>
      <AuthForm action={sendResetLink} submit="Send the link">
        <EmailField />
      </AuthForm>
      <p className="border-t pt-5 text-muted">
        <TextLink href="/login">Back to log in</TextLink>
      </p>
    </MainWrapper>
  );
}
