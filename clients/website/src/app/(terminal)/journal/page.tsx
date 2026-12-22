import { JournalView } from "@/modules/workspace";

type PageProps = { searchParams: Promise<{ error?: string }> };

export default async function Page({ searchParams }: PageProps) {
  return <JournalView {...await searchParams} />;
}
