import { Button } from "bokman-ui/button";
import { Input } from "bokman-ui/input";
import Link from "next/link";
import { FormHeader } from "../components/form-header";
import { MainWrapper } from "../components/main-wrapper";

export function LoginView() {
  return (
    <MainWrapper>
      <FormHeader>
        <h1>Welcome back</h1>
      </FormHeader>
      <div className="flex w-full flex-col gap-4">
        <Input type="email" aria-label="Email address" className="h-12" placeholder="Enter email address" required />
        <Button type="submit" className="h-12 rounded-full">
          Continue
        </Button>
        <p className="text-center">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </MainWrapper>
  );
}
