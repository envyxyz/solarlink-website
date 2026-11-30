"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { IconButton } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { icon } from "@/components/ui/icons";
import { calculatorContent } from "@/content/calculator";
import { toolsContent } from "@/content/tools";
import { fill } from "@/lib/sizing";
import type { ApplianceDef, ApplianceState } from "@/lib/calc/types";

export type ApplianceRowProps = {
  def: ApplianceDef;
  value: ApplianceState;
  /** Called with the whole next row state (qty, watts, day, night). */
  onValueChange: (next: ApplianceState) => void;
};

const { copy } = calculatorContent;
const { maxHours, hourStep } = toolsContent;
const maxQty = 99;

/** One hours field. What is being typed stays until blur. */
function Hours({ label, name, value, onValueChange }: { label: string; name: string; value: number; onValueChange: (hours: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <div className="w-20">
      <Field
        compact
        label={label}
        aria-label={fill(copy.hoursName, { label, name })}
        type="number"
        inputMode="decimal"
        min={0}
        max={maxHours}
        step={hourStep}
        value={draft ?? String(value)}
        onChange={(e) => {
          setDraft(e.target.value);
          const n = e.target.valueAsNumber;
          if (Number.isFinite(n)) onValueChange(Math.min(maxHours, Math.max(0, n)));
        }}
        onBlur={() => setDraft(null)}
      />
    </div>
  );
}

/** Name, a `- n +` stepper, day hours and night hours. The name's fixed basis makes every row wrap alike. */
export function ApplianceRow({ def, value, onValueChange }: ApplianceRowProps) {
  const setQty = (qty: number) => onValueChange({ ...value, qty: Math.min(maxQty, Math.max(0, qty)) });

  return (
    <div data-id={def.id} data-qty={value.qty} className="flex flex-wrap items-end gap-3 py-4">
      <span className="flex min-h-control min-w-0 grow basis-40 items-center text-body text-tone-ink">{def.name}</span>
      {/* Wraps only on very narrow screens (320px reflow). */}
      <div className="ml-auto flex flex-wrap items-end justify-end gap-2">
        <div className="flex items-center gap-1">
          <IconButton label={fill(copy.removeOne, { name: def.name })} disabled={value.qty <= 0} onClick={() => setQty(value.qty - 1)}>
            <Minus {...icon} />
          </IconButton>
          <span className="tabular min-w-8 text-center text-body text-tone-ink" aria-live="polite">
            {value.qty}
          </span>
          <IconButton label={fill(copy.addOne, { name: def.name })} disabled={value.qty >= maxQty} onClick={() => setQty(value.qty + 1)}>
            <Plus {...icon} />
          </IconButton>
        </div>
        <Hours label={copy.dayHoursLabel} name={def.name} value={value.day} onValueChange={(day) => onValueChange({ ...value, day })} />
        <Hours label={copy.nightHoursLabel} name={def.name} value={value.night} onValueChange={(night) => onValueChange({ ...value, night })} />
      </div>
    </div>
  );
}
