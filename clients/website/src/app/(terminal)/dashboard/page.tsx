import { DashboardView } from "@/modules/dashboard";

type PageProps = { searchParams: Promise<{ error?: string }> };

export default async function Page({ searchParams }: PageProps) {
  return <DashboardView {...await searchParams} />;
}
