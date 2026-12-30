"use client";

import { useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Match Tailwind's sm breakpoint, including when a phone changes orientation.
const phoneQuery = "(width < 40rem)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(phoneQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function usePhoneLayout() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(phoneQuery).matches,
    () => false,
  );
}

type ControlsProps = {
  label: string;
  title: string;
  index: number;
  total: number;
  onStep: (direction: -1 | 1) => void;
  loop?: boolean;
};

export function CarouselControls({
  label, title, index, total, onStep, loop = false,
}: ControlsProps) {
  const buttonClass =
    "grid size-11 place-items-center rounded-full border border-border bg-background text-foreground active:bg-muted disabled:opacity-35 focus-visible:outline-primary";

  return (
    <div className="mt-3 flex items-center justify-center gap-5 sm:hidden">
      <button
        type="button"
        aria-label={`Previous ${label}`}
        className={buttonClass}
        disabled={!loop && index === 0}
        onClick={() => onStep(-1)}
      >
        <ChevronLeft size={18} />
      </button>
      <span aria-live="polite" aria-atomic="true" className="text-sm font-semibold tabular-nums">
        <span className="sr-only">{title}, </span>
        {index + 1} <span className="text-muted-foreground">of {total}</span>
      </span>
      <button
        type="button"
        aria-label={`Next ${label}`}
        className={buttonClass}
        disabled={!loop && index === total - 1}
        onClick={() => onStep(1)}
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
