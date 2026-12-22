import { MarketsView } from "@/modules/markets";

type PageProps = { searchParams: Promise<{ symbol?: string }> };

export default async function Page({ searchParams }: PageProps) {
  return <MarketsView {...await searchParams} />;
}
