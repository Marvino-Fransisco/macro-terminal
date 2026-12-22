import { WatchlistView } from "@/modules/stocks";

type PageProps = { searchParams: Promise<{ error?: string }> };

export default async function Page({ searchParams }: PageProps) {
  return <WatchlistView {...await searchParams} />;
}
