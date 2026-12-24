"use client";

import { Sidebar } from "bokman-ui/sidebar";
import { SidebarContent } from "bokman-ui/sidebar-content";
import { SidebarGroup } from "bokman-ui/sidebar-group";
import { SidebarHeader } from "bokman-ui/sidebar-header";
import { SidebarLink } from "bokman-ui/sidebar-link";
import { SidebarProvider } from "bokman-ui/sidebar-provider";
import { SidebarTrigger } from "bokman-ui/sidebar-trigger";
import { ChartCandlestick, ChevronLeft, ChevronRight } from "lucide-react";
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
  const desk = NAVIGATION.find(({ items }) => items.some(({ href }) => href === active));
  const pages = desk?.items ?? [];
  const index = pages.findIndex(({ href }) => href === active);
  const current = pages[index];
  const previous = pages.at(index - 1);
  const next = pages[index + 1] ?? pages[0];

  return (
    <SidebarProvider className="terminal-workspace min-h-screen items-stretch bg-background text-primary">
      <Sidebar label="Terminal" className="sticky top-0 h-screen border-e">
        <SidebarHeader>
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
            <ChartCandlestick size={20} className="text-success" />
            Macro Terminal
          </Link>
        </SidebarHeader>
        <SidebarContent className="flex flex-col gap-3">
          {NAVIGATION.map(({ label, items }) => (
            <SidebarGroup
              key={label}
              label={label}
              className="gap-0 [&>h3]:font-mono [&>h3]:text-[10px] [&>h3]:tracking-widest [&>h3]:uppercase"
            >
              {items.map(({ href, label: name, icon }) => (
                <SidebarLink
                  key={href}
                  href={href}
                  icon={icon}
                  className="h-8 text-xs aria-[current=page]:bg-success aria-[current=page]:text-success"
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
        <main className="mx-auto w-full max-w-screen-2xl flex-1 px-3 py-4 sm:px-5">
          {current && previous && next && active !== "/currencies/compare" ? (
            <div className="terminal-desk">
              <nav
                aria-label="Desk pages"
                className="mb-3 flex items-center justify-between gap-2 border-b pb-2 font-mono text-[11px] text-muted"
              >
                <span className="flex items-center gap-2 uppercase tracking-widest">
                  <current.icon size={15} className="text-success" />
                  {desk?.label}
                  <span className="text-success">
                    {index + 1} / {pages.length}
                  </span>
                </span>
                <div className="flex divide-x border bg-base">
                  <Link
                    href={previous.href}
                    aria-label={`Previous: ${previous.label}`}
                    className="flex items-center gap-1 px-2 py-1.5 hover:bg-light hover:text-primary"
                  >
                    <ChevronLeft size={14} />
                    <span className="hidden lg:inline">{previous.label}</span>
                  </Link>
                  <Link
                    href={next.href}
                    aria-label={`Next: ${next.label}`}
                    className="flex items-center gap-1 px-2 py-1.5 hover:bg-light hover:text-primary"
                  >
                    <span className="hidden lg:inline">{next.label}</span>
                    <ChevronRight size={14} />
                  </Link>
                </div>
              </nav>
              {children}
            </div>
          ) : (
            children
          )}
        </main>
      </div>
    </SidebarProvider>
  );
}
