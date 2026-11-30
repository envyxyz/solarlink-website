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

/** From 64rem the three tiles share three grid rows (label, figure, note), so their figures line up whatever wraps. */
const IN_ROW = "lg:row-span-3 lg:grid lg:grid-rows-subgrid lg:content-start lg:gap-y-1 lg:p-3 xl:p-4";

/** One tile: a small label, a rolling figure and an optional line under it. The figure is also written out for screen readers (the rolling digits are hidden from them). */
function Tile({ label, figure, note, tag, className }: { label: string; figure: string; note?: string; tag?: string; className?: string }) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1 rounded-tile bg-tone-surface p-4 text-tone-ink", className)}>
      {/* In the row of three the tag drops to the note row, under the figure. */}
      <p className="flex flex-wrap items-center gap-x-2 text-small text-tone-ink-2 lg:contents">
        <span>{label}</span>
        {tag && <span className="rounded-pill bg-tone-track px-2 text-caption text-tone-ink lg:row-start-3 lg:self-start lg:justify-self-start">{tag}</span>}
      </p>
      {/* Sizes that hold the longest figure (the top factory bill per year, "Rs 24,000,000") inside the tile at each width. */}
      <p className="tabular text-h3 lg:text-tile-figure">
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

  // The headline tile names itself; the group label belongs to the full set (on phones it sits above the summary button).
  if (variant === "compact") {
    return (
      <div data-variant="compact">
        <Tile label={`${copy.tiles.saving}, ${noun}`} figure={saving} tag={copy.estimateTag} />
      </div>
    );
  }

  // The saving comes first. From 64rem: three in a row. Under it: the saving across, then the other two side by side.
  return (
    <div data-variant="full" role="group" aria-label={aria.resultTiles} className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-2 xl:gap-3">
        <Tile label={copy.tiles.saving} figure={saving} tag={copy.estimateTag} className={cn("sm:col-span-2 lg:col-span-1", IN_ROW)} />
        <Tile label={copy.tiles.generated} figure={`${grouped(result.units[period])}${NBSP}${copy.tileUnits.units}`} className={IN_ROW} />
        <Tile
          className={IN_ROW}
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
