import { CompareView } from "@/modules/currencies";

type PageProps = { searchParams: Promise<{ base?: string; quote?: string }> };

export default async function Page({ searchParams }: PageProps) {
  return <CompareView {...await searchParams} />;
}
