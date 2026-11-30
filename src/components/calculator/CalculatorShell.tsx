import type { ReactNode } from "react";
import { calculatorContent } from "@/content/calculator";
import { CalcStage } from "./CalcStage";
import { ResultTiles } from "./ResultTiles";

const { aria } = calculatorContent;

export type CalculatorShellProps = {
  /** The scrolling right column (desktop) or the content under the sticky strip (mobile). */
  options: ReactNode;
};

/**
 * Desktop (64rem up): two columns on a sunken stage. The left column is sticky for the viewport height (padded down
 * past the nav), the right column scrolls with the page. Under 64rem: a compact strip (stage image and one headline
 * tile) sticks under the nav and the options scroll beneath. Each side is hidden with CSS, so nothing is read twice.
 * Job 3 owns this file.
 */
export function CalculatorShell({ options }: CalculatorShellProps) {
  return (
    <div className="rounded-stage bg-tone-sunken p-4 lg:p-6">
      <section aria-label={aria.stage} className="sticky top-20 z-20 -mx-4 -mt-4 flex flex-col gap-2 rounded-t-stage bg-tone-sunken px-4 pt-4 pb-3 lg:hidden">
        <CalcStage variant="compact" />
        <ResultTiles variant="compact" />
      </section>
      <div className="grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-8">
        <section aria-label={aria.stage} className="flex min-h-0 flex-col gap-4 max-lg:hidden lg:sticky lg:top-0 lg:h-svh lg:pt-28 lg:pb-6">
          <ResultTiles variant="full" />
          {/* A size container: the stage keeps its ratio and fits what the column has left under the tiles. */}
          <div className="min-h-0 flex-1" style={{ containerType: "size" }}>
            <CalcStage variant="full" />
          </div>
        </section>
        <section aria-label={aria.options} className="min-w-0 max-lg:pb-24">
          {options}
        </section>
      </div>
    </div>
  );
}
