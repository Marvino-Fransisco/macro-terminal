import { Logo } from "@/components/shared/logo";
import { Container } from "bokman-ui/container";
import { Navbar } from "bokman-ui/navbar";
import { NavbarActions } from "bokman-ui/navbar-actions";
import { NavbarBrand } from "bokman-ui/navbar-brand";
import { NavbarContent } from "bokman-ui/navbar-content";
import { NavbarLink } from "bokman-ui/navbar-link";
import Link from "next/link";

export function LandingNavbar() {
  return (
    <header>
      <Navbar className="border-b">
        <Container className="min-h-12 sm:min-h-16">
          <NavbarBrand className="flex items-center gap-1 tracking-tight md:me-6 [&_img]:size-10 sm:[&_img]:size-14">
            <Logo />
            <span className="hidden md:inline">Macro Terminal</span>
          </NavbarBrand>
          <NavbarContent>
            <NavbarLink asChild className="h-10">
              <Link href="/macro">Terminal</Link>
            </NavbarLink>
            <NavbarLink asChild className="hidden h-10 sm:inline-flex">
              <Link href="/currencies">Currencies</Link>
            </NavbarLink>
            <NavbarLink asChild className="h-10">
              <Link href="/pricing">Pricing</Link>
            </NavbarLink>
          </NavbarContent>
          <NavbarActions>
            <NavbarLink asChild className="h-10 px-2 sm:px-4">
              <Link href="/login">Log in</Link>
            </NavbarLink>
            <NavbarLink asChild variant="solid" className="h-10 px-3 font-semibold sm:px-4">
              <Link href="/signup">Join for free</Link>
            </NavbarLink>
          </NavbarActions>
        </Container>
      </Navbar>
    </header>
  );
}
