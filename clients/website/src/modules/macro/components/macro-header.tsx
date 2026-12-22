import { getTerminal } from "../api/get-terminal";
import { RefreshButton } from "./refresh-button";

export async function MacroHeader() {
  const { refresh } = await getTerminal();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
      <strong className="text-base font-semibold">US economy</strong>
      <RefreshButton {...refresh} />
    </header>
  );
}
