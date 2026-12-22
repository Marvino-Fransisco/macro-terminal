import { updatePassword } from "../api/actions";
import { AuthForm } from "../components/auth-form";
import { FormHeader } from "../components/form-header";
import { MainWrapper } from "../components/main-wrapper";
import { PasswordField } from "../components/password-field";

export function UpdatePasswordView() {
  return (
    <MainWrapper>
      <FormHeader>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Choose a new password</h1>
      </FormHeader>
      <AuthForm action={updatePassword} submit="Save password">
        <PasswordField label="New password" isNew />
      </AuthForm>
    </MainWrapper>
  );
}
