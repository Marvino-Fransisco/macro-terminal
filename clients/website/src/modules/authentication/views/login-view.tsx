import Link from "next/link";
import { EmailEntry } from "../components/email-entry";
import { FormHeader } from "../components/form-header";
import { MainWrapper } from "../components/main-wrapper";

export function LoginView() {
  return (
    <MainWrapper>
      <FormHeader>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Welcome back</h1>
        <p className="leading-relaxed text-muted">Enter your email to log in to Macro Terminal.</p>
      </FormHeader>
      <EmailEntry />
      <p className="border-t pt-5 text-muted">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="font-semibold text-primary underline-offset-4 hover:underline">
          Sign up
        </Link>
      </p>
    </MainWrapper>
  );
}
