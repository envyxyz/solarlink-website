// Shared types for the immersive solar calculator (wave 0 contract, 30 Nov 2026). Types only, so node and client can both import it.
// Relative `.ts` imports because scripts/calc-check.mjs runs estimate.ts with node.
import type { Fact, OutletSlug } from "../../content.ts";
import type { SizingConstants } from "../sizing.ts";
import type { BatteryInput } from "../tools/battery.ts";
import type { ApplianceState } from "../tools/state.ts";

export type { ApplianceState };

export type ProjectType = "home" | "shop" | "factory" | "farm";
/** By bill uses `CalcState.bill`; By appliances uses `CalcState.appliances`. */
export type CalcMode = "bill" | "appliances";
export type SystemType = "on-grid" | "hybrid";
/** The result tiles' toggle. */
export type Period = "day" | "month" | "year";
export type CityId = "lahore" | "islamabad" | "sargodha" | "faisalabad" | "gujranwala" | "karachi" | "peshawar" | "hyderabad" | "quetta";

/** Ids from src/content/tools.ts `appliances`. Every id there must appear here. */
export type ApplianceId =
  | "led-bulb" | "led-tube" | "ceiling-fan" | "inverter-fan" | "pedestal-fan" | "air-cooler" | "refrigerator" | "freezer" | "tv" | "router" | "laptop"
  | "desktop" | "dispenser" | "washer" | "iron" | "microwave" | "pump" | "ac-1" | "ac-15" | "ac-2";

/**
 * What the visitor picked. Plain, serialisable.
 * Units: bill = Rs per month; appliances[id] = { qty, watts each, day hours, night hours }.
 */
export type CalcState = {
  project: ProjectType;
  city: CityId;
  mode: CalcMode;
  /** Rs per month, whole rupees. Used when mode is "bill". */
  bill: number;
  /** Every appliance id is present; qty 0 means not added. Used when mode is "appliances". */
  appliances: Record<ApplianceId, ApplianceState>;
  system: SystemType;
  period: Period;
};

/** Value per period. day = month / 30, year = month x 12 (see estimate.ts). */
export type ByPeriod = { day: number; month: number; year: number };

export type CalcResult = {
  /** System size in kW, rounded up to the next 0.5 kW (size() from lib/sizing.ts). */
  kw: number;
  panels: number;
  /** Units (kWh) generated per period, whole units. */
  units: ByPeriod;
  /** Estimated bill saving in whole rupees per period: min(units generated, units used) x the city's Rs per unit. An estimate, never a quote. */
  saving: ByPeriod;
  /** Units the visitor uses per month (bill / rate, or load totals). */
  usageMonth: number;
  /** Battery size in kWh for hybrid (batteryNeed().requiredKwh); null for on-grid. */
  batteryKwh: number | null;
  /** True when panels exceed `EstimateConstants.maxPanels`: show the roof-cap note. */
  capped: boolean;
};

/** Everything estimate() needs besides the state. Built by `estimateConstants()` in src/lib/calc/config.ts from content. */
export type EstimateConstants = {
  /** sunHours, performanceRatio, panelWatts; ratePerUnit is the fallback when a city has no rate. */
  sizing: SizingConstants;
  /** Rs per unit by city (starts at 50 for every company until real tariffs arrive). */
  rates: Record<CityId, number>;
  maxPanels: number;
  /** Cap per daytime and night hours field (12). */
  maxHours: number;
  /** Share of daily use that falls at night, 0 to 1. Sizes the battery in By bill mode. */
  nightShare: number;
  /** Voltage, depth of discharge and efficiency for hybrid; watts and hours are overridden from the load. */
  battery: BatteryInput;
};

export type Box = { left: number; top: number; width: number; height: number };

/** An image shipped as `${stem}.avif` and `${stem}.webp`. Width and height are the real pixels; alt text is from content. */
export type ImageRef = { stem: string; width: number; height: number; alt: string };

/** One appliance cut-out placed on the room image. Box values are percent (0 to 100) of the room image, from scripts/room-cut.mjs. */
export type RoomSlot = { appliance: ApplianceId; image: ImageRef; box: Box };

export type ProjectConfig = {
  id: ProjectType;
  label: string;
  /** Caption pill under the stage, e.g. "Home". The mode is appended by `copy.caption`. */
  caption: string;
  /** One plain line on the scroller card: what the project type covers, no claims. */
  description: string;
  /** Outside view: the stage image in By bill mode (LCP for the default project). null: not shipped, the stage stays empty. */
  outside: ImageRef | null;
  /** Room with every appliance drawn in: the By appliances stand-in while `room` or `slots` is missing. */
  roomFull: ImageRef | null;
  /** Empty room: with `slots`, the stage image in By appliances mode, cut-outs laid over it. */
  room: ImageRef | null;
  /** Where the fly-in zooms to, percent of the outside image (the window). */
  windowPoint: { x: number; y: number };
  slots: RoomSlot[];
  /** Slider range for this project's monthly bill, Rs. */
  bill: { min: number; max: number; step: number; start: number };
};

export type City = { id: CityId; name: string; company: string; outlet: OutletSlug };

/** Appliance row definition (list, label, watts and starting hours). Mirrors src/content/tools.ts `appliances`. */
export type ApplianceDef = { id: ApplianceId; name: string; watts: number; day: number; night: number };

export type SystemOption = { id: SystemType; title: string; text: string };

/** Content shape of src/content/calculator.ts. Estimate numbers are Facts: unconfirmed, shown because the page labels them as estimates. */
export type CalculatorContent = {
  asOf: string;
  copy: {
    title: string;
    projectLabel: string;
    cityLabel: string;
    modeLabel: string;
    modes: { bill: { label: string; short?: string }; appliances: { label: string; short?: string } };
    billLabel: string;
    billInputLabel: string;
    appliancesLabel: string;
    /** The text button beside the appliances heading; aria.clearAppliances (which contains this word) is its name. */
    clearAppliances: string;
    dayHoursLabel: string;
    nightHoursLabel: string;
    /** {label}, {name}: an hours field's accessible name. */
    hoursName: string;
    systemLabel: string;
    /** Heading of the last group: the result (phones) and the WhatsApp button. */
    summaryLabel: string;
    systems: SystemOption[];
    /** {kwh} */
    batteryLine: string;
    noBatteryLine: string;
    periods: { day: string; month: string; year: string };
    periodLabel: string;
    /** Noun for the WhatsApp text and aria: day, month, year. */
    periodNouns: { day: string; month: string; year: string };
    tiles: { saving: string; generated: string; system: string };
    tileUnits: { units: string; kw: string; panelOne: string; panelMany: string };
    disclaimer: string;
    cappedNote: string;
    summaryButton: string;
    summaryButtonQuote: string;
    /** {project}, {mode}: "Home, by bill". */
    caption: string;
    modeWord: { bill: string; appliances: string };
    scrollPrev: string;
    scrollNext: string;
    /** {name} */
    addOne: string;
    /** {name} */
    removeOne: string;
    /** {n}: "{n} added". */
    quantityBadge: string;
    noPicture: string;
  };
  /** Accessible names for non-text parts. */
  aria: { stage: string; resultTiles: string; projectScroller: string; options: string; billSlider: string; applianceList: string; clearAppliances: string; roomScene: string };
  cities: City[];
  defaultCity: CityId;
  projects: ProjectConfig[];
  defaultProject: ProjectType;
  appliances: ApplianceDef[];
  /** Estimate constants as facts. */
  numbers: {
    ratePerUnit: Fact<number>;
    /** Rs per unit by city. */
    rates: Record<CityId, Fact<number>>;
    nightShare: Fact<number>;
  };
  /**
   * WhatsApp message with {slots}: {project} {city} {company} {mode} {inputs} {system} {battery} {kw} {panels} {generated} {saving} {period}.
   * {kw} is a bare number (the template writes the unit); {panels} carries its own word (copy.tileUnits).
   * {inputs} is billInputs ({bill}) or applianceInputs ({items}); items are applianceItem ({qty} {name} {watts} {hours}) joined by itemSeparator;
   * noAppliances stands in when none is added. Filled by buildSummary() in SummaryButton.tsx.
   */
  whatsapp: {
    template: string;
    batteryPart: string;
    billInputs: string;
    applianceInputs: string;
    applianceItem: string;
    itemSeparator: string;
    noAppliances: string;
  };
  /** Fly-in timing: flyMs (ms), roomFrom (start scale of the room, 1.12), flyScale (how far the outside image zooms toward its window, 2.4), liftPx (rise of a cut-out, 8). */
  motion: { flyMs: number; roomFrom: number; flyScale: number; liftPx: number };
};
