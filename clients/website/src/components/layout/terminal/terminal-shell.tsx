"use client";

import { Sidebar } from "bokman-ui/sidebar";
import { SidebarContent } from "bokman-ui/sidebar-content";
import { SidebarGroup } from "bokman-ui/sidebar-group";
import { SidebarHeader } from "bokman-ui/sidebar-header";
import { SidebarLink } from "bokman-ui/sidebar-link";
import { SidebarProvider } from "bokman-ui/sidebar-provider";
import { SidebarTrigger } from "bokman-ui/sidebar-trigger";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { CommandMenu } from "./command-menu";
import { activePath, NAVIGATION } from "./navigation";

type TerminalShellProps = { account: ReactNode; children: ReactNode };

const isPlainClick = ({ button, metaKey, ctrlKey, shiftKey, altKey }: MouseEvent) =>
  button === 0 && !metaKey && !ctrlKey && !shiftKey && !altKey;

export function TerminalShell({ account, children }: TerminalShellProps) {
  const router = useRouter();
  const active = activePath(usePathname());

  return (
    <SidebarProvider className="min-h-screen items-stretch">
      <Sidebar label="Terminal" className="sticky top-0 h-screen border-e">
        <SidebarHeader>
          <Link href="/" className="font-semibold tracking-tight">
            Macro Terminal
          </Link>
        </SidebarHeader>
        <SidebarContent className="flex flex-col gap-4">
          {NAVIGATION.map(({ label, items }) => (
            <SidebarGroup key={label} label={label}>
              {items.map(({ href, label: name, icon }) => (
                <SidebarLink
                  key={href}
                  href={href}
                  icon={icon}
                  active={href === active}
                  aria-current={href === active ? "page" : undefined}
                  onClick={(event) => {
                    if (isPlainClick(event)) {
                      event.preventDefault();
                      router.push(href);
                    }
                  }}
                >
                  {name}
                </SidebarLink>
              ))}
            </SidebarGroup>
          ))}
        </SidebarContent>
      </Sidebar>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b bg-background px-4 py-2">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <CommandMenu />
          </div>
          {account}
        </header>
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">{children}</main>
      </div>
    </SidebarProvider>
  );
}
