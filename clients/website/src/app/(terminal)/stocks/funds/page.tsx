import { FundsView } from "@/modules/stocks";

type PageProps = { searchParams: Promise<{ fund?: string }> };

export default async function Page({ searchParams }: PageProps) {
  return <FundsView {...await searchParams} />;
}
