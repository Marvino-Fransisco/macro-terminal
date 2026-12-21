import Link from "next/link";
import { EmailEntry } from "../components/email-entry";
import { FormHeader } from "../components/form-header";
import { MainWrapper } from "../components/main-wrapper";

export function SignUpView() {
  return (
    <MainWrapper>
      <FormHeader>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Create your free account</h1>
        <p className="leading-relaxed text-muted">
          Track economic signals and explore how new data could change the outlook.
        </p>
      </FormHeader>
      <EmailEntry />
      <p className="border-t pt-5 text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary underline-offset-4 hover:underline">
          Log in
        </Link>
      </p>
    </MainWrapper>
  );
}
