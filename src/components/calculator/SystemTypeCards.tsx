"use client";

import { useId } from "react";
import { calculatorContent } from "@/content/calculator";
import { cn } from "@/lib/cn";
import { fill } from "@/lib/sizing";
import { fmt } from "@/lib/tools/common";
import type { SystemType } from "@/lib/calc/types";

const { copy } = calculatorContent;

export type SystemTypeCardsProps = {
  value: SystemType;
  onValueChange: (system: SystemType) => void;
  /** Battery size a hybrid system would need (kWh), whichever card is selected. */
  batteryKwh: number;
};

/** Two radio cards, On-grid and Hybrid, each ending in a battery line. A native radio group: arrow keys move and select. */
export function SystemTypeCards({ value, onValueChange, batteryKwh }: SystemTypeCardsProps) {
  const name = useId();
  return (
    <fieldset className="min-w-0">
      {/* The group heading shows this name on screen. */}
      <legend className="sr-only">{copy.systemLabel}</legend>
      {/* auto-rows-fr keeps the two cards equal when they stack, too. */}
      <div className="grid auto-rows-fr gap-3 sm:grid-cols-2">
        {copy.systems.map((o) => {
          const on = o.id === value;
          return (
            <label
              key={o.id}
              data-system={o.id}
              className={cn(
                "choice-card press relative flex min-h-control-lg cursor-pointer flex-col gap-2 rounded-card border p-6 text-tone-ink",
                on ? "border-accent-line bg-accent-tint" : "border-transparent bg-tone-surface",
              )}
            >
              <input type="radio" name={name} value={o.id} checked={on} onChange={() => onValueChange(o.id)} className="sr-only" />
              <span className={cn("text-title", on ? "font-bold" : "font-normal")}>{o.title}</span>
              <span className="text-small text-tone-ink-2">{o.text}</span>
              <span className="tabular text-small">{o.id === "hybrid" ? fill(copy.batteryLine, { kwh: fmt(batteryKwh, 1) }) : copy.noBatteryLine}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
