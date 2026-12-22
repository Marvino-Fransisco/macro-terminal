import { AlertsView } from "@/modules/workspace";

type PageProps = { searchParams: Promise<{ error?: string }> };

export default async function Page({ searchParams }: PageProps) {
  return <AlertsView {...await searchParams} />;
}
