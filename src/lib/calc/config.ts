// Turns the calculator content into what estimate() and the provider need. Wave 0 (30 Nov 2026), kept by the integrator.
import { sizing } from "@/content";
import { calculatorContent } from "@/content/calculator";
import { toolsContent } from "@/content/tools";
import { show } from "@/lib/facts";
import { sizingConfig } from "@/components/home/sizingConfig";
import type { ApplianceId, CalcState, CityId, EstimateConstants } from "./types";

const c = calculatorContent;

export function estimateConstants(): EstimateConstants {
  const fallback = show(c.numbers.ratePerUnit) ?? 50;
  const rates = Object.fromEntries(c.cities.map((city) => [city.id, show(c.numbers.rates[city.id]) ?? fallback])) as Record<CityId, number>;
  return {
    sizing: { ...sizingConfig().constants, ratePerUnit: fallback },
    rates,
    maxPanels: sizing.grid.cols * sizing.grid.rows,
    maxHours: toolsContent.maxHours,
    nightShare: show(c.numbers.nightShare) ?? 0.4,
    battery: toolsContent.batteryDefaults,
  };
}

/** Starting state: default project and city, the project's starting bill, no appliances added, on-grid, per month. */
export function defaultCalcState(): CalcState {
  const project = c.projects.find((p) => p.id === c.defaultProject) ?? c.projects[0];
  return {
    project: project.id,
    city: c.defaultCity,
    mode: "bill",
    bill: project.bill.start,
    appliances: Object.fromEntries(c.appliances.map((a) => [a.id, { qty: 0, watts: a.watts, day: a.day, night: a.night }])) as CalcState["appliances"],
    system: "on-grid",
    period: "month",
  };
}

export type { ApplianceId };
