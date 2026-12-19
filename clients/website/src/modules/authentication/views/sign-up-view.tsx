import { Button } from "bokman-ui/button";
import { Input } from "bokman-ui/input";
import Link from "next/link";
import { FormHeader } from "../components/form-header";
import { MainWrapper } from "../components/main-wrapper";

export function SignUpView() {
  return (
    <MainWrapper>
      <FormHeader>
        <h1>Create your free account</h1>
        <p className="hidden sm:block">
          Create your free account to start analysing or creating market thesis based on macroeconomics data.
        </p>
        <p className="sm:hidden">No credit card required. Cancel anytime.</p>
      </FormHeader>
      <div className="flex w-full flex-col gap-3">
        <Input type="email" aria-label="Email address" className="h-12" placeholder="Enter email address" required />
        <Button type="submit" className="h-12 rounded-full">
          Continue
        </Button>
        <p className="text-center">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold">
            Log in
          </Link>
        </p>
      </div>
    </MainWrapper>
  );
}
