"use client";

import { Slider } from "@/components/ui/Slider";
import { formatPrice } from "@/components/ui/Price";
import { NumField } from "@/components/tools/ToolShell";
import { calculatorContent } from "@/content/calculator";
import { clamp } from "@/lib/tools/common";

const { copy, aria } = calculatorContent;

export type BillInputProps = {
  /** Rs per month. */
  value: number;
  /** Slider and number field bounds for the selected project, Rs. */
  range: { min: number; max: number; step: number };
  onValueChange: (bill: number) => void;
};

/** Monthly bill in rupees: the existing Slider plus a number field. */
export function BillInput({ value, range, onValueChange }: BillInputProps) {
  const send = (n: number) => onValueChange(clamp(Math.round(n), range.min, range.max));
  return (
    <div className="flex flex-col gap-4 rounded-card bg-tone-surface p-6 text-tone-ink">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-small text-tone-ink-2">{copy.billLabel}</p>
        <p className="tabular text-figure">{formatPrice(value)}</p>
      </div>
      <Slider label={aria.billSlider} valueText={formatPrice(value)} value={value} onValueChange={send} min={range.min} max={range.max} step={range.step} />
      <NumField label={copy.billInputLabel} value={value} onValue={send} min={range.min} max={range.max} step={range.step} />
    </div>
  );
}
