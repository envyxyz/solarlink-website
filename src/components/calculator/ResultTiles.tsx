"use client";

import { useCalc } from "./CalcProvider";

export type ResultTilesProps = {
  /** full: three tiles and the period toggle (desktop). compact: one headline tile (mobile strip). */
  variant: "full" | "compact";
};

/** Saving estimate, energy generated, panels and kW, with the Per day / month / year toggle. Job 3 owns this file. */
export function ResultTiles({ variant }: ResultTilesProps) {
  const { result } = useCalc();
  return <div data-variant={variant}>{result.kw}</div>;
}
