"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { defaultCalcState, estimateConstants } from "@/lib/calc/config";
import { estimate } from "@/lib/calc/estimate";
import type { CalcResult, CalcState } from "@/lib/calc/types";

/**
 * The one way to change the state. A partial is merged shallowly (`set({ mode: "appliances" })`); a function gets the
 * previous state and returns the next whole state (use it for per-appliance edits:
 * `set((s) => ({ ...s, appliances: { ...s.appliances, [id]: { ...s.appliances[id], qty } } }))`).
 */
export type CalcSet = (change: Partial<CalcState> | ((previous: CalcState) => CalcState)) => void;

export type CalcContextValue = { state: CalcState; set: CalcSet; result: CalcResult };

const CalcContext = createContext<CalcContextValue | null>(null);

/** Plain React state with defaults from content; result is estimate(state) recomputed on every change. Persistence (solarlink.tools.v2) is wired later by the integrator. */
export function CalcProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CalcState>(defaultCalcState);
  const constants = useMemo(() => estimateConstants(), []);
  const result = useMemo(() => estimate(state, constants), [state, constants]);
  const set = useCallback<CalcSet>((change) => setState((prev) => (typeof change === "function" ? change(prev) : { ...prev, ...change })), []);
  const value = useMemo(() => ({ state, set, result }), [state, set, result]);
  return <CalcContext.Provider value={value}>{children}</CalcContext.Provider>;
}

export function useCalc(): CalcContextValue {
  const ctx = useContext(CalcContext);
  if (!ctx) throw new Error("useCalc must be used inside CalcProvider");
  return ctx;
}
