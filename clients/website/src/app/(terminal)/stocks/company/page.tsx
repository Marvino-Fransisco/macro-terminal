import { CompanyView } from "@/modules/stocks";

type PageProps = { searchParams: Promise<{ ticker?: string; error?: string }> };

export default async function Page({ searchParams }: PageProps) {
  return <CompanyView {...await searchParams} />;
}
