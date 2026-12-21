import { Container } from "bokman-ui/container";
import { LandingNavbar } from "@/components/layout/navbar/landing-navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LandingNavbar />
      <Container>{children}</Container>
    </>
  );
}
