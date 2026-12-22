import { LoginView } from "@/modules/authentication";

type PageProps = { searchParams: Promise<{ next?: string; error?: string }> };

export default async function Login({ searchParams }: PageProps) {
  return <LoginView {...await searchParams} />;
}
