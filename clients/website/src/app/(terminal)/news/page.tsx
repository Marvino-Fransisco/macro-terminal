import { NewsView } from "@/modules/news";

type PageProps = { searchParams: Promise<{ region?: string; feed?: string; error?: string }> };

export default async function Page({ searchParams }: PageProps) {
  return <NewsView {...await searchParams} />;
}
