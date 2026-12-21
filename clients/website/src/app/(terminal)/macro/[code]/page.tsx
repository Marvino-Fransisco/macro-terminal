import { MetricView } from "@/modules/macro";

type PageProps = { params: Promise<{ code: string }>; searchParams: Promise<{ range?: string }> };

export default async function Page({ params, searchParams }: PageProps) {
  const [{ code }, { range }] = await Promise.all([params, searchParams]);

  return <MetricView code={decodeURIComponent(code)} range={range} />;
}
