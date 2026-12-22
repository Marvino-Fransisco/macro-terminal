"use client";

import { Button } from "bokman-ui/button";
import { Combobox } from "bokman-ui/combobox";
import { ArrowLeftRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { comparePath } from "../lib/format";

type PairPickerProps = { base: string; quote: string; options: { id: string; label: string }[] };

export function PairPicker({ base, quote, options }: PairPickerProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const open = (nextBase: string, nextQuote: string) =>
    startTransition(() => router.push(comparePath(nextBase, nextQuote)));

  return (
    <div className="flex flex-wrap items-center gap-2" aria-busy={isPending}>
      <Combobox label="First country" options={options} value={base} onValueChange={(value) => open(value, quote)} />
      <Button size="icon" variant="ghost" aria-label="Swap the countries" onClick={() => open(quote, base)}>
        <ArrowLeftRight size={16} aria-hidden="true" />
      </Button>
      <Combobox label="Second country" options={options} value={quote} onValueChange={(value) => open(base, value)} />
    </div>
  );
}
