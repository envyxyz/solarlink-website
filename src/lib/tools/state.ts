// The values every tool and the solar calculator share and keep in localStorage. Pure: sanitize() turns anything read back
// into a safe state. Relative `.ts` imports only: scripts/tools-check.mjs runs this file with node.
import { calculatorContent as calc } from "../../content/calculator.ts";
import type { CalcMode, CalcState, Period, ProjectType, SystemType } from "../calc/types.ts";
import { BATTERY_LIMITS } from "./battery.ts";
import { clamp } from "./common.ts";

export type ApplianceState = { qty: number; watts: number; day: number; night: number };
export type ToolState = {
  mode: "rs" | "units";
  bill: number;
  /** A CityId. The older tools only know outlet slugs: they read it through toolView(). */
  city: string;
  /** The calculator's choices. `calcMode` is separate from `mode`, the older tools' Rs or units switch. */
  project: ProjectType;
  calcMode: CalcMode;
  system: SystemType;
  period: Period;
  appliances: Record<string, ApplianceState>;
  battery: { watts: number; hours: number; voltage: number; dod: number; eff: number };
};
export type Bounds = { min: number; max: number; step: number };
export type StateConfig = {
  appliances: { id: string; watts: number; day: number; night: number }[];
  rs: Bounds & { start: number };
  units: Bounds;
  cities: string[];
  battery: ToolState["battery"];
  maxHours: number;
};

export function defaultState(c: StateConfig): ToolState {
  return {
    mode: "rs",
    bill: c.rs.start,
    city: c.cities[0],
    project: calc.defaultProject,
    calcMode: "bill",
    system: "on-grid",
    period: "month",
    appliances: Object.fromEntries(c.appliances.map((a) => [a.id, { qty: 0, watts: a.watts, day: a.day, night: a.night }])),
    battery: { ...c.battery },
  };
}

const num = (v: unknown, fallback: number, min: number, max: number) => (typeof v === "number" && Number.isFinite(v) ? clamp(v, min, max) : fallback);
const obj = (v: unknown): Record<string, unknown> => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});
const pick = <T extends string>(v: unknown, allowed: readonly T[], fallback: T): T => (allowed.includes(v as T) ? (v as T) : fallback);

/** The monthly bill range, in Rs, of a calculator project. */
const billRange = (id: ProjectType) => (calc.projects.find((p) => p.id === id) ?? calc.projects[0]).bill;

/** Fills, clamps and drops anything unknown, so stale or hand-edited storage cannot break a tool. */
export function sanitize(raw: unknown, c: StateConfig): ToolState {
  const d = defaultState(c);
  const r = obj(raw);
  const mode = r.mode === "units" ? "units" : "rs";
  const project = pick(r.project, calc.projects.map((p) => p.id), d.project);
  // In Rs the bill follows the project's range; in units (older tools only) it keeps the units range.
  const b = mode === "rs" ? billRange(project) : c.units;
  const start = mode === "units" ? c.units.min : project === d.project ? c.rs.start : billRange(project).start;
  const apps = obj(r.appliances);
  const bat = obj(r.battery);
  const L = BATTERY_LIMITS;
  return {
    mode,
    bill: num(r.bill, start, b.min, b.max),
    city: pick(r.city, calc.cities.map((x) => x.id), d.city),
    project,
    calcMode: pick(r.calcMode, ["bill", "appliances"], d.calcMode),
    system: pick(r.system, ["on-grid", "hybrid"], d.system),
    period: pick(r.period, ["day", "month", "year"], d.period),
    appliances: Object.fromEntries(
      Object.entries(d.appliances).map(([id, a]) => {
        const s = obj(apps[id]);
        return [id, { qty: Math.floor(num(s.qty, a.qty, 0, 99)), watts: num(s.watts, a.watts, 1, 10000), day: num(s.day, a.day, 0, c.maxHours), night: num(s.night, a.night, 0, c.maxHours) }];
      }),
    ),
    battery: {
      watts: num(bat.watts, d.battery.watts, L.watts.min, L.watts.max),
      hours: num(bat.hours, d.battery.hours, L.hours.min, L.hours.max),
      voltage: (L.voltages as readonly number[]).includes(bat.voltage as number) ? (bat.voltage as number) : d.battery.voltage,
      dod: num(bat.dod, d.battery.dod, L.dod.min, L.dod.max),
      eff: num(bat.eff, d.battery.eff, L.eff.min, L.eff.max),
    },
  };
}

/** What the older tools see: an outlet slug for the city and an Rs bill inside their own slider. The saved state is untouched. */
export function toolView(s: ToolState, c: StateConfig): ToolState {
  const city = c.cities.includes(s.city) ? s.city : (calc.cities.find((x) => x.id === s.city)?.outlet ?? c.cities[0]);
  const bill = s.mode === "rs" ? clamp(s.bill, c.rs.min, c.rs.max) : s.bill;
  return city === s.city && bill === s.bill ? s : { ...s, city, bill };
}

/** An older tool picked an Rs bill the saved project cannot hold: go back to the default project, so the pick is not clamped away. */
export function fitProject(previous: ToolState, next: ToolState): ToolState {
  if (next.mode !== "rs" || (next.mode === previous.mode && next.bill === previous.bill)) return next;
  const r = billRange(next.project);
  return next.bill >= r.min && next.bill <= r.max ? next : { ...next, project: calc.defaultProject };
}

/** The calculator's view of the saved state. A bill the older tools left in units is shown in Rs. */
export function toCalcState(s: ToolState): CalcState {
  const r = billRange(s.project);
  const bill = s.mode === "rs" ? s.bill : clamp(Math.round(s.bill * calc.numbers.ratePerUnit.value), r.min, r.max);
  return {
    project: s.project,
    city: s.city as CalcState["city"],
    mode: s.calcMode,
    bill,
    appliances: s.appliances as CalcState["appliances"],
    system: s.system,
    period: s.period,
  };
}

/** Writes the calculator's state back. While the bill is unchanged, the older tools keep their Rs or units choice. */
export function fromCalcState(s: ToolState, next: CalcState): ToolState {
  const { mode, bill, ...rest } = next;
  const money = bill === toCalcState(s).bill ? { mode: s.mode, bill: s.bill } : { mode: "rs" as const, bill };
  return { ...s, ...rest, ...money, calcMode: mode };
}
