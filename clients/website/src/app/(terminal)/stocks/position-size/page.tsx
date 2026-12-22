import { PositionSizeView } from "@/modules/stocks";

type PageProps = {
  searchParams: Promise<{ account?: string; risk?: string; entry?: string; stop?: string; target?: string }>;
};

export default async function Page({ searchParams }: PageProps) {
  return <PositionSizeView {...await searchParams} />;
}
