import { ScenariosView } from "@/modules/macro";

type PageProps = { searchParams: Promise<{ market?: string }> };

export default async function Page({ searchParams }: PageProps) {
  return <ScenariosView {...await searchParams} />;
}
