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
const maxTotal = maxHours * 2;
const snap = (h: number) => Math.round(h / hourStep) * hourStep;

/** Name, a `- n +` stepper and hours per day (day plus night; edits keep the day/night split). */
export function ApplianceRow({ def, value, onValueChange }: ApplianceRowProps) {
  const total = value.day + value.night;
  const [draft, setDraft] = useState<string | null>(null);

  const setQty = (qty: number) => onValueChange({ ...value, qty: Math.min(maxQty, Math.max(0, qty)) });
  const setHours = (raw: number) => {
    const h = Math.min(maxTotal, Math.max(0, raw));
    if (total <= 0) return onValueChange({ ...value, day: Math.min(maxHours, h), night: Math.max(0, h - maxHours) });
    const k = h / total;
    onValueChange({ ...value, day: Math.min(maxHours, snap(value.day * k)), night: Math.min(maxHours, snap(value.night * k)) });
  };

  return (
    <div data-id={def.id} data-qty={value.qty} className="flex flex-col gap-3 py-3">
      <div className="flex items-center justify-between gap-3">
        <span className="text-body text-tone-ink">{def.name}</span>
        <div className="flex items-center gap-2">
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
      </div>
      {value.qty > 0 && (
        <Field
          label={`${copy.hoursLabel}, ${def.name}`}
          type="number"
          inputMode="decimal"
          min={0}
          max={maxTotal}
          step={hourStep}
          value={draft ?? String(total)}
          onChange={(e) => {
            setDraft(e.target.value);
            const n = e.target.valueAsNumber;
            if (Number.isFinite(n)) setHours(n);
          }}
          onBlur={() => setDraft(null)}
        />
      )}
    </div>
  );
}
