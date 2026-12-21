import Link from "next/link";
import { getTerminal } from "../api/get-terminal";
import { RefreshButton } from "./refresh-button";

export async function MacroHeader() {
  const { refresh } = await getTerminal();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b py-4">
      <nav className="flex items-center gap-6 text-sm font-medium" aria-label="Macro">
        <strong className="text-base">US macro</strong>
        <Link href="/macro" className="hover:underline">
          Signals
        </Link>
        <Link href="/macro/scenarios" className="hover:underline">
          Scenarios
        </Link>
      </nav>
      <RefreshButton {...refresh} />
    </header>
  );
}
