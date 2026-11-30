// The calculator's maths. STUB from wave 0 (30 Nov 2026): job 1 replaces the body and keeps this signature.
// Pure: no imports from the app, so scripts/calc-check.mjs can run it with node. Relative `.ts` imports only.
import { size } from "../sizing.ts";
import type { CalcResult, CalcState, EstimateConstants } from "./types.ts";

export function estimate(state: CalcState, constants: EstimateConstants): CalcResult {
  const rate = constants.rates[state.city] ?? constants.sizing.ratePerUnit;
  const s = size("rs", state.bill, { ...constants.sizing, ratePerUnit: rate }, constants.maxPanels);
  const usageMonth = Math.round(state.bill / rate);
  const month = s.generation;
  const saving = Math.round(Math.min(month, usageMonth) * rate);
  return {
    kw: s.kw,
    panels: s.panels,
    units: { day: Math.round(month / 30), month, year: month * 12 },
    saving: { day: Math.round(saving / 30), month: saving, year: saving * 12 },
    usageMonth,
    batteryKwh: null,
    capped: s.capped,
  };
}
