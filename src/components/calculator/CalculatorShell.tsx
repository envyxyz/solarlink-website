import type { ReactNode } from "react";
import { CalcStage } from "./CalcStage";
import { ResultTiles } from "./ResultTiles";

export type CalculatorShellProps = {
  /** The scrolling right column (desktop) or the content under the sticky strip (mobile). */
  options: ReactNode;
};

/** Desktop split: sticky left column (tiles, period toggle, stage), scrolling options on the right. Mobile: compact sticky strip, options below. Job 3 owns this file. */
export function CalculatorShell({ options }: CalculatorShellProps) {
  return (
    <div>
      <div>
        <ResultTiles variant="full" />
        <CalcStage variant="full" />
      </div>
      <div>{options}</div>
    </div>
  );
}
