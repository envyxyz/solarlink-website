/*
  Copy, cities, project types and starting numbers for the immersive solar calculator (/solar-calculator/).
  WAVE 0 PLACEHOLDERS (30 Nov 2026): the shape is final, values are placeholders. Job 2 writes the real copy; the integrator
  fills each project's room `slots` from scripts/room-cut.mjs. Image stems do not exist until job 9 ships them.
  Estimate numbers are Facts: unconfirmed, shownAsEstimate (the page labels the result as an estimate). Rupee figure is the
  owner exception of 30 Nov 2026 (CLAUDE.md rule 9). Rawalpindi, Multan and Gilgit never appear.
  Read by node (check-content): `import type` and relative `.ts` imports only; plain strings and numbers.
*/
import type { Fact } from "../content.ts";
import type { ApplianceDef, CalculatorContent, CityId, ImageRef, ProjectConfig } from "../lib/calc/types.ts";
import { toolsContent } from "./tools.ts";

const SRC = "Owner decision 30 Nov 2026: starting estimate, real tariffs not yet confirmed by the client";
const est = <T>(value: T): Fact<T> => ({ value, confirmed: false, shownAsEstimate: true, source: SRC });
const PLACEHOLDER_TEXT = "Placeholder";

const img = (stem: string, width: number, height: number, alt: string): ImageRef => ({ stem: `/images/calculator/${stem}`, width, height, alt });

const project = (id: ProjectConfig["id"], label: string, bill: ProjectConfig["bill"], windowPoint: ProjectConfig["windowPoint"]): ProjectConfig => ({
  id,
  label,
  caption: label,
  thumb: img(`${id}-thumb`, 480, 320, PLACEHOLDER_TEXT),
  outside: img(`${id}-outside`, 1600, 1200, PLACEHOLDER_TEXT),
  room: img(`${id}-room`, 1600, 1200, PLACEHOLDER_TEXT),
  windowPoint,
  slots: [],
  bill,
});

const cities: CalculatorContent["cities"] = [
  { id: "lahore", name: "Lahore", company: "LESCO", outlet: "lahore" },
  { id: "islamabad", name: "Islamabad", company: "IESCO", outlet: "islamabad" },
  { id: "sargodha", name: "Sargodha", company: "FESCO", outlet: "sargodha" },
  { id: "faisalabad", name: "Faisalabad", company: "FESCO", outlet: "sargodha" },
  { id: "gujranwala", name: "Gujranwala", company: "GEPCO", outlet: "lahore" },
  { id: "karachi", name: "Karachi", company: "K-Electric", outlet: "lahore" },
  { id: "peshawar", name: "Peshawar", company: "PESCO", outlet: "islamabad" },
  { id: "hyderabad", name: "Hyderabad", company: "HESCO", outlet: "lahore" },
  { id: "quetta", name: "Quetta", company: "QESCO", outlet: "lahore" },
];

export const calculatorContent: CalculatorContent = {
  asOf: "30 Nov 2026",
  copy: {
    title: "Solar calculator",
    projectLabel: "Type of project",
    cityLabel: "City",
    modeLabel: "Calculate by",
    modes: { bill: { label: "By bill" }, appliances: { label: "By appliances" } },
    billLabel: "Monthly bill",
    billInputLabel: "Monthly bill in rupees",
    appliancesLabel: "Appliances",
    hoursLabel: "Hours a day",
    systemLabel: "System type",
    systems: [
      { id: "on-grid", title: "On-grid", text: "Placeholder" },
      { id: "hybrid", title: "Hybrid", text: "Placeholder" },
    ],
    batteryLine: "Battery about {kwh} kWh",
    periods: { day: "Per day", month: "Per month", year: "Per year" },
    periodLabel: "Show results",
    periodNouns: { day: "day", month: "month", year: "year" },
    tiles: { saving: "Estimated bill saving", generated: "Energy generated", system: "System" },
    tileUnits: { units: "units", kw: "kW", panelOne: "{n} panel", panelMany: "{n} panels" },
    estimateTag: "Estimate",
    disclaimer: "An estimate from your inputs and a starting rate per unit. A free site survey confirms the real figures.",
    cappedNote: "A system this large needs more space than one roof: we will design a ground or multi-roof system.",
    summaryButton: "Get summary on WhatsApp",
    summaryButtonQuote: "Request a quote",
    caption: "{project}, {mode}",
    modeWord: { bill: "by bill", appliances: "by appliances" },
    scrollPrev: "Previous project types",
    scrollNext: "Next project types",
    addOne: "Add one {name}",
    removeOne: "Remove one {name}",
    quantityBadge: "{n} added",
    noPicture: "Counted in your result, no picture in this room",
  },
  aria: {
    stage: "Your building",
    resultTiles: "Your result",
    projectScroller: "Type of project",
    options: "Calculator options",
    billSlider: "Monthly bill",
    applianceList: "Appliances you run",
    roomScene: "Room with your appliances",
  },
  cities,
  defaultCity: "lahore" satisfies CityId,
  projects: [
    project("home", "Home", { min: 5000, max: 300000, step: 1000, start: 45000 }, { x: 52, y: 55 }),
    project("shop", "Shop or office", { min: 10000, max: 500000, step: 5000, start: 100000 }, { x: 50, y: 58 }),
    project("factory", "Factory", { min: 50000, max: 2000000, step: 10000, start: 400000 }, { x: 50, y: 55 }),
    project("farm", "Farm (tube well)", { min: 10000, max: 600000, step: 5000, start: 80000 }, { x: 50, y: 55 }),
  ],
  defaultProject: "home",
  appliances: toolsContent.appliances as ApplianceDef[],
  numbers: {
    ratePerUnit: est(50),
    rates: Object.fromEntries(cities.map((c) => [c.id, est(50)])) as Record<CityId, Fact<number>>,
    nightShare: est(0.4),
  },
  whatsapp: {
    template:
      "Hello SolarLink, I used your solar calculator.\nProject: {project}\nCity: {city} ({company})\nCalculated {mode}: {inputs}\nSystem: {system}{battery}\nSystem size: {kw}, {panels}\nEnergy generated: {generated} units per {period}\nEstimated bill saving: Rs {saving} per {period} (an estimate)\nPlease arrange a free site survey.",
    batteryPart: ", battery about {kwh} kWh",
    billInputs: "monthly bill Rs {bill}",
    applianceInputs: "{items}",
    applianceItem: "{qty} x {name}",
  },
  motion: { flyMs: 700, roomFrom: 1.12, liftPx: 8 },
};
