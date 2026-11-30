"use client";

import { useCalc } from "./CalcProvider";

export type CalcStageProps = {
  /** full: the desktop stage with its caption pill. compact: the reduced-height mobile strip image. */
  variant: "full" | "compact";
};

/** Outside image (By bill) that flies through the window point into the room (By appliances), plus the caption pill. Job 4 owns this file. */
export function CalcStage({ variant }: CalcStageProps) {
  const { state } = useCalc();
  return <div data-variant={variant} data-project={state.project} data-mode={state.mode} />;
}
