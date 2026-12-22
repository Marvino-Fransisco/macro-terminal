import { StrengthView } from "@/modules/currencies";

type PageProps = { searchParams: Promise<{ show?: string }> };

export default async function Page({ searchParams }: PageProps) {
  return <StrengthView {...await searchParams} />;
}
