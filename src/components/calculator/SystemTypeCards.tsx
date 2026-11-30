"use client";

import { useId } from "react";
import { Check } from "lucide-react";
import { icon } from "@/components/ui/icons";
import { calculatorContent } from "@/content/calculator";
import { cn } from "@/lib/cn";
import { fill } from "@/lib/sizing";
import { fmt } from "@/lib/tools/common";
import type { SystemType } from "@/lib/calc/types";

const { copy } = calculatorContent;

export type SystemTypeCardsProps = {
  value: SystemType;
  onValueChange: (system: SystemType) => void;
  /** Battery size for the hybrid card's line (kWh), or null when on-grid. */
  batteryKwh: number | null;
};

/** Two radio cards, On-grid and Hybrid; Hybrid adds a battery size line. A native radio group: arrow keys move and select. */
export function SystemTypeCards({ value, onValueChange, batteryKwh }: SystemTypeCardsProps) {
  const name = useId();
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-3 text-small text-tone-ink">{copy.systemLabel}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {copy.systems.map((o) => {
          const on = o.id === value;
          return (
            <label
              key={o.id}
              className={cn(
                "press relative flex min-h-control-lg cursor-pointer flex-col gap-1 rounded-card border-2 p-4 text-tone-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-tone-ink",
                on ? "border-tone-ink bg-tone-surface shadow-float" : "border-transparent bg-tone-sunken",
              )}
            >
              <input type="radio" name={name} value={o.id} checked={on} onChange={() => onValueChange(o.id)} className="sr-only" />
              <span className="flex items-center justify-between gap-2 text-title">
                {o.title}
                <Check {...icon} aria-hidden className={cn("shrink-0 transition-opacity dur-fast", on ? "opacity-100" : "opacity-0")} />
              </span>
              <span className="text-small text-tone-ink-2">{o.text}</span>
              {o.id === "hybrid" && batteryKwh !== null && <span className="tabular text-small">{fill(copy.batteryLine, { kwh: fmt(batteryKwh, 1) })}</span>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
