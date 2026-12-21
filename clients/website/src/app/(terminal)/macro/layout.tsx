import { Container } from "bokman-ui/container";
import { MacroHeader } from "@/modules/macro";

export const dynamic = "force-dynamic";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Container className="max-w-6xl">
      <MacroHeader />
      <main>{children}</main>
    </Container>
  );
}
