import { togglePin } from "../api/actions";
import type { Pin } from "../api/types";
import { ActionButton } from "./action-button";

type PinButtonProps = { pin: Pin; pins: Pin[]; back: string };

export function PinButton({ pin, pins, back }: PinButtonProps) {
  const isPinned = pins.some(({ kind, reference }) => kind === pin.kind && reference === pin.reference);

  return (
    <ActionButton
      action={togglePin}
      fields={{ ...pin, back }}
      label={isPinned ? "Remove from dashboard" : "Add to dashboard"}
      variant={isPinned ? "ghost" : "outline"}
    />
  );
}
