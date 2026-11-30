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
 * The whole page under the header bar, light in both themes. Desktop (64rem up): two halves that reach the window edges.
 * The left one (a soft stage) is sticky and exactly fills the window under the bar; the right one is the lightest
 * surface, one narrow column that scrolls with the page. Under 64rem: a compact strip (stage image and one headline
 * tile) sticks under the bar and the options scroll beneath. Each side is hidden with CSS, so nothing is read twice.
 */
export function CalculatorShell({ options }: CalculatorShellProps) {
  return (
    <div data-calc-app="" className="bg-surface">
      <section aria-label={aria.stage} className="z-20 flex flex-col gap-2 bg-sunken px-4 py-2 roomy:sticky roomy:top-bar lg:hidden">
        <CalcStage variant="compact" />
        <ResultTiles variant="compact" />
      </section>
      <div className="grid lg:grid-cols-2 lg:items-start">
        <section aria-label={aria.stage} className="flex flex-col gap-3 bg-sunken pt-6 pb-4 max-lg:hidden lg:calc-fixed lg:sticky lg:top-bar lg:overflow-y-auto">
          <div className="px-6 xl:px-8">
            <ResultTiles variant="full" />
          </div>
          {/* A size container: the stage keeps its ratio and fits what the column has left under the tiles. */}
          <div className="flex min-h-48 flex-1 px-4">
            <div className="flex flex-1 items-center justify-center" style={{ containerType: "size" }}>
              <CalcStage variant="full" />
            </div>
          </div>
        </section>
        <section aria-label={aria.options} className="min-w-0 px-4 pt-10 pb-24 sm:px-6 lg:px-12 lg:pt-12 xl:px-16">
          <div className="mx-auto max-w-calc">{options}</div>
        </section>
      </div>
    </div>
  );
}
