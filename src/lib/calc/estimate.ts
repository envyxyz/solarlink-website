// The calculator's maths (job 1, 30 Nov 2026). Pure: relative `.ts` imports only, so scripts/calc-check.mjs runs it with node.
// By bill: size("rs"). By appliances: loadTotals, then size("units"). day = month / 30, year = month x 12.
import { size } from "../sizing.ts";
import { loadTotals } from "../tools/load.ts";
import { batteryNeed } from "../tools/battery.ts";
import type { CalcResult, CalcState, EstimateConstants } from "./types.ts";

/** The night is treated as 12 hours when turning night energy into a battery load. */
const NIGHT_HOURS = 12;

export function estimate(state: CalcState, constants: EstimateConstants): CalcResult {
  const rate = constants.rates[state.city] ?? constants.sizing.ratePerUnit;
  const sizing = { ...constants.sizing, ratePerUnit: rate };

  let usageMonth: number;
  let nightKwhDay: number;
  let s;
  if (state.mode === "appliances") {
    const load = loadTotals(Object.values(state.appliances), constants.maxHours);
    usageMonth = Math.round(load.unitsMonth);
    nightKwhDay = load.nightKwh;
    s = size("units", load.unitsMonth, sizing, constants.maxPanels);
  } else {
    usageMonth = Math.round(state.bill / rate);
    nightKwhDay = (state.bill / rate / 30) * constants.nightShare;
    s = size("rs", state.bill, sizing, constants.maxPanels);
  }

  const month = s.generation;
  const saving = Math.round(Math.min(month, usageMonth) * rate);
  const batteryKwh =
    state.system === "hybrid"
      ? nightKwhDay > 0
        ? batteryNeed({ ...constants.battery, watts: (nightKwhDay * 1000) / NIGHT_HOURS, hours: NIGHT_HOURS }).requiredKwh
        : 0
      : null;

  return {
    kw: s.kw,
    panels: s.panels,
    units: { day: Math.round(month / 30), month, year: month * 12 },
    saving: { day: Math.round(saving / 30), month: saving, year: saving * 12 },
    usageMonth,
    batteryKwh,
    capped: s.capped,
  };
}
