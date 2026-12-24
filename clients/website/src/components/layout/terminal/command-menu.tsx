"use client";

import { Button } from "bokman-ui/button";
import { Command } from "bokman-ui/command";
import { Dialog } from "bokman-ui/dialog";
import { Kbd } from "bokman-ui/kbd";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { COMMANDS } from "./navigation";

export function CommandMenu() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setIsOpen((current) => !current);
      }
    };

    addEventListener("keydown", onKeyDown);

    return () => removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <Dialog
      title="Go to"
      open={isOpen}
      onOpenChange={setIsOpen}
      trigger={
        <Button variant="outline" className="gap-2">
          <Search size={14} aria-hidden="true" /> Search
          <Kbd className="hidden sm:inline">⌘K</Kbd>
        </Button>
      }
    >
      <Command
        label="Search pages"
        items={COMMANDS}
        footer={<span className="text-xs text-muted-foreground">⌘ / Ctrl + Enter opens a new tab</span>}
        onItemSelect={({ id }, { modifier }) => {
          const destination = COMMANDS.find((item) => item.id === id);

          if (!destination) {
            return;
          }

          setIsOpen(false);

          if (modifier) {
            window.open(destination.id, "_blank", "noopener,noreferrer");

            return;
          }

          router.push(destination.id);
        }}
      />
    </Dialog>
  );
}
