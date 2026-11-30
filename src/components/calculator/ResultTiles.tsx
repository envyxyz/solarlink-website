"use client";

import { RollingNumber } from "@/components/ui/RollingNumber";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { formatPrice } from "@/components/ui/Price";
import { calculatorContent } from "@/content/calculator";
import { cn } from "@/lib/cn";
import { fill } from "@/lib/sizing";
import type { Period } from "@/lib/calc/types";
import { useCalc } from "./CalcProvider";

const { copy, aria } = calculatorContent;
const periodOptions = (Object.keys(copy.periods) as Period[]).map((value) => ({ value, label: copy.periods[value] }));
/** A unit stays on the line of its number (DESIGN.md: `10 kW`). */
const NBSP = " ";
const grouped = (n: number) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(n));

export type ResultTilesProps = {
  /** full: three tiles and the period toggle (desktop). compact: one headline tile (mobile strip). */
  variant: "full" | "compact";
};

/** One tile: a small label, a rolling figure and an optional line under it. The figure is also written out for screen readers (the rolling digits are hidden from them). */
function Tile({ label, figure, note, tag, big }: { label: string; figure: string; note?: string; tag?: string; big?: boolean }) {
  return (
    <div className="flex min-w-0 flex-col gap-1 rounded-tile bg-tone-surface p-4 text-tone-ink">
      <p className="flex flex-wrap items-center gap-x-2 text-small text-tone-ink-2">
        <span>{label}</span>
        {tag && <span className="rounded-pill bg-tone-track px-2 text-caption text-tone-ink">{tag}</span>}
      </p>
      <p className={cn("tabular", big ? "text-figure" : "text-figure-compact")}>
        <RollingNumber text={figure} />
        <span className="sr-only">{figure}</span>
      </p>
      {note && <p className="text-small text-tone-ink-2">{note}</p>}
    </div>
  );
}

/** Saving estimate, energy generated, panels and kW, with the Per day / month / year toggle. Job 3 owns this file. */
export function ResultTiles({ variant }: ResultTilesProps) {
  const { state, set, result } = useCalc();
  const period = state.period;
  const saving = formatPrice(result.saving[period]);
  const noun = copy.periodNouns[period];

  if (variant === "compact") {
    return (
      <div data-variant="compact" role="group" aria-label={aria.resultTiles}>
        <Tile label={`${copy.tiles.saving}, ${noun}`} figure={saving} tag={copy.estimateTag} big />
      </div>
    );
  }

  return (
    <div data-variant="full" role="group" aria-label={aria.resultTiles} className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-3">
        <Tile label={copy.tiles.saving} figure={saving} tag={copy.estimateTag} />
        <Tile label={copy.tiles.generated} figure={`${grouped(result.units[period])}${NBSP}${copy.tileUnits.units}`} />
        <Tile
          label={copy.tiles.system}
          figure={`${result.kw}${NBSP}${copy.tileUnits.kw}`}
          note={fill(result.panels === 1 ? copy.tileUnits.panelOne : copy.tileUnits.panelMany, { n: result.panels })}
        />
      </div>
      <SegmentedControl
        label={copy.periodLabel}
        options={periodOptions}
        value={period}
        onValueChange={(value) => set({ period: value as Period })}
        className="self-start max-sm:self-stretch"
      />
    </div>
  );
}
