import { MacroHeader } from "@/modules/macro";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MacroHeader />
      {children}
    </>
  );
}
