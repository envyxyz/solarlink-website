/*
  Copy, cities, project types and starting numbers for the immersive solar calculator (/solar-calculator/).
  Copy written 30 Nov 2026. Each project's room `slots` list the appliances its room picture shows (the same lists as
  design/img/p-calculator.txt). The `box` values and the 320 x 320 cut-out sizes are PLACEHOLDERS: the 12 renders do not exist
  yet. When they do, paste the slots printed by scripts/room-cut.mjs over each `slotsFor(...)` call and set the real
  thumb, outside and room sizes (steps in design/img/p-calculator.txt). Until then every image 404s and the stage shows its
  empty well (the components clip a missing image away).
  Estimate numbers are Facts: unconfirmed, shownAsEstimate (the page labels the result as an estimate). Rupee figure is the
  owner exception of 30 Nov 2026 (CLAUDE.md rule 9). Rawalpindi, Multan and Gilgit never appear.
  Read by node (check-content): `import type` and relative `.ts` imports only; plain strings and numbers.
*/
import type { Fact } from "../content.ts";
import type { ApplianceDef, ApplianceId, Box, CalculatorContent, CityId, ImageRef, ProjectConfig, RoomSlot } from "../lib/calc/types.ts";
import { toolsContent } from "./tools.ts";

const SRC = "Owner decision 30 Nov 2026: starting estimate, real tariffs not yet confirmed by the client";
const est = <T>(value: T): Fact<T> => ({ value, confirmed: false, shownAsEstimate: true, source: SRC });

const img = (stem: string, width: number, height: number, alt: string): ImageRef => ({ stem: `/images/calculator/${stem}`, width, height, alt });

const PLACEHOLDER_BOX: Box = { left: 0, top: 0, width: 10, height: 10 };
const names = Object.fromEntries(toolsContent.appliances.map((a) => [a.id, a.name])) as Record<ApplianceId, string>;

/** One cut-out per appliance the room picture shows. Box is a placeholder until the integrator fills it from room-cut. */
const slotsFor = (id: ProjectConfig["id"], list: ApplianceId[]): RoomSlot[] =>
  list.map((appliance) => ({ appliance, image: img(`${id}-room-${appliance}`, 320, 320, names[appliance]), box: PLACEHOLDER_BOX }));

const project = (
  id: ProjectConfig["id"],
  label: string,
  alts: { thumb: string; outside: string; room: string },
  bill: ProjectConfig["bill"],
  windowPoint: ProjectConfig["windowPoint"],
  slotIds: ApplianceId[],
): ProjectConfig => ({
  id,
  label,
  caption: label,
  thumb: img(`${id}-thumb`, 480, 320, alts.thumb),
  outside: img(`${id}-outside`, 1600, 1200, alts.outside),
  room: img(`${id}-room`, 1600, 1200, alts.room),
  windowPoint,
  slots: slotsFor(id, slotIds),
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
    modes: { bill: { label: "By bill", short: "Bill" }, appliances: { label: "By appliances", short: "Appliances" } },
    billLabel: "Monthly bill",
    billInputLabel: "Monthly bill in rupees",
    appliancesLabel: "Appliances you run",
    hoursLabel: "Hours a day",
    systemLabel: "System type",
    systems: [
      { id: "on-grid", title: "On-grid", text: "Runs with the grid and cuts your bill in the daytime. No battery." },
      { id: "hybrid", title: "Hybrid", text: "Adds a battery so the evening and the load-shedding hours run on solar too." },
    ],
    batteryLine: "Battery about {kwh} kWh",
    periods: { day: "Per day", month: "Per month", year: "Per year" },
    periodLabel: "Show results per",
    periodNouns: { day: "day", month: "month", year: "year" },
    tiles: { saving: "Estimated bill saving", generated: "Energy generated", system: "System size" },
    tileUnits: { units: "units", kw: "kW", panelOne: "{n} panel", panelMany: "{n} panels" },
    estimateTag: "Estimate",
    disclaimer: "An estimate from your inputs and a starting rate per unit, not a quote. A free site survey confirms the real figures.",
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
    stage: "Your building, updated as you choose",
    resultTiles: "Your estimated result",
    projectScroller: "Type of project",
    options: "Calculator options",
    billSlider: "Monthly bill in rupees",
    applianceList: "Appliances you run",
    roomScene: "Room showing the appliances you added",
  },
  cities,
  defaultCity: "lahore" satisfies CityId,
  projects: [
    project(
      "home",
      "Home",
      { thumb: "A house with solar panels on the roof", outside: "A Pakistani house with solar panels on the roof in morning light", room: "A living room with the appliances you added" },
      { min: 5000, max: 300000, step: 1000, start: 45000 },
      { x: 52, y: 55 },
      ["ceiling-fan", "ac-15", "tv", "refrigerator", "washer", "microwave", "dispenser", "router", "laptop", "led-bulb", "pedestal-fan", "iron"],
    ),
    project(
      "shop",
      "Shop or office",
      { thumb: "A shop with solar panels on the roof", outside: "A shop and office building with solar panels on the roof in morning light", room: "An office with the appliances you added" },
      { min: 10000, max: 500000, step: 5000, start: 100000 },
      { x: 50, y: 58 },
      ["ceiling-fan", "ac-15", "desktop", "laptop", "dispenser", "freezer", "refrigerator", "router", "led-bulb"],
    ),
    project(
      "factory",
      "Factory",
      { thumb: "A factory with solar panels on the roof", outside: "A factory with solar panels covering the roof in morning light", room: "A factory floor with the appliances you added" },
      { min: 50000, max: 2000000, step: 10000, start: 400000 },
      { x: 50, y: 55 },
      ["ceiling-fan", "pedestal-fan", "pump", "desktop", "ac-15", "dispenser", "led-bulb", "air-cooler"],
    ),
    project(
      "farm",
      "Farm (tube well)",
      { thumb: "A farm with a tube well and solar panels", outside: "A farm with a tube well powered by solar panels in morning light", room: "A farm tube well room with the appliances you added" },
      { min: 10000, max: 600000, step: 5000, start: 80000 },
      { x: 50, y: 55 },
      ["pump", "ceiling-fan", "pedestal-fan", "air-cooler", "refrigerator", "led-bulb"],
    ),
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
      "Hello SolarLink, I used your solar calculator.\nProject: {project}\nCity: {city} ({company})\nCalculated {mode}: {inputs}\nSystem: {system}{battery}\nSystem size: {kw} kW, {panels}\nEnergy generated: {generated} units per {period}\nEstimated bill saving: Rs {saving} per {period} (an estimate)\nPlease arrange a free site survey.",
    batteryPart: ", battery about {kwh} kWh",
    billInputs: "monthly bill Rs {bill}",
    applianceInputs: "{items}",
    applianceItem: "{qty} x {name} ({watts} W each, {hours} hours a day)",
    itemSeparator: "; ",
    noAppliances: "none added",
  },
  motion: { flyMs: 700, roomFrom: 1.12, flyScale: 2.4, liftPx: 8 },
};
