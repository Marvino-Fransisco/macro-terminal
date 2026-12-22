import { TerminalShell } from "@/components/layout/terminal/terminal-shell";
import { AccountMenu } from "@/modules/authentication";

export const dynamic = "force-dynamic";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <TerminalShell account={<AccountMenu />}>{children}</TerminalShell>;
}
