import { MacroHeader } from "@/modules/macro";

export const dynamic = "force-dynamic";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4">
      <MacroHeader />
      <main>{children}</main>
    </div>
  );
}
