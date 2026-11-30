"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { toolConfig } from "@/components/tools/toolConfig";
import { useCalcState } from "@/components/tools/useToolState";
import { estimateConstants } from "@/lib/calc/config";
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

/**
 * The state is the shared saved state (localStorage `solarlink.tools.v2`, see useCalcState): the server and the first client
 * render use the starting values, saved values arrive right after hydration. `result` is estimate(state), recomputed on every change.
 */
export function CalcProvider({ children }: { children: ReactNode }) {
  // The config object must stay the same between renders (useCalcState keys its reads on it).
  const config = useMemo(() => toolConfig().state, []);
  const [state, set] = useCalcState(config);
  const constants = useMemo(() => estimateConstants(), []);
  const result = useMemo(() => estimate(state, constants), [state, constants]);
  const value = useMemo(() => ({ state, set, result }), [state, set, result]);
  return <CalcContext.Provider value={value}>{children}</CalcContext.Provider>;
}

export function useCalc(): CalcContextValue {
  const ctx = useContext(CalcContext);
  if (!ctx) throw new Error("useCalc must be used inside CalcProvider");
  return ctx;
}
