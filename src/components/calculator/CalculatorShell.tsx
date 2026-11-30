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
 * The whole page under the header bar. Desktop (64rem up): two halves that reach the window edges. The left one (soft
 * surface) is sticky and exactly fills the window under the bar; the right one is plain and scrolls with the page.
 * Under 64rem: a compact strip (stage image and one headline tile) sticks under the bar and the options scroll
 * beneath. Each side is hidden with CSS, so nothing is read twice.
 */
export function CalculatorShell({ options }: CalculatorShellProps) {
  return (
    <div data-calc-app="">
      <section aria-label={aria.stage} className="z-20 flex flex-col gap-2 bg-tone-sunken px-4 py-3 roomy:sticky roomy:top-bar lg:hidden">
        <CalcStage variant="compact" />
        <ResultTiles variant="compact" />
      </section>
      <div className="grid lg:grid-cols-2 lg:items-start">
        <section aria-label={aria.stage} className="flex flex-col gap-4 bg-tone-sunken p-6 max-lg:hidden lg:calc-fixed lg:sticky lg:top-bar lg:overflow-y-auto">
          <ResultTiles variant="full" />
          {/* A size container: the stage keeps its ratio and fits what the column has left under the tiles. */}
          <div className="flex min-h-48 flex-1 items-center" style={{ containerType: "size" }}>
            <CalcStage variant="full" />
          </div>
        </section>
        <section aria-label={aria.options} className="min-w-0 px-4 pt-6 pb-24 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-2xl">{options}</div>
        </section>
      </div>
    </div>
  );
}
