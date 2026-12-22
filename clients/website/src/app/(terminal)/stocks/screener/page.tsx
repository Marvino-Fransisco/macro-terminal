import { ScreenerView } from "@/modules/stocks";

type PageProps = {
  searchParams: Promise<{ growth?: string; margin?: string; earnings?: string; trend?: string; sort?: string }>;
};

export default async function Page({ searchParams }: PageProps) {
  return <ScreenerView {...await searchParams} />;
}
