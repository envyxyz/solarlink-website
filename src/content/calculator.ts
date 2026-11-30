/*
  Copy, cities, project types and starting numbers for the immersive solar calculator (/solar-calculator/).
  Copy written 30 Nov 2026. Pictures: an image is used only once its stem is listed in SHIPPED, so the page never asks for a
  file that is not there. An empty room plus `cutOuts` switches a project from the full-room stand-in to cut-outs
  (steps in design/img/p-calculator.txt).
  Estimate numbers are Facts: unconfirmed, shownAsEstimate (the page labels the result as an estimate). Rupee figure is the
  owner exception of 30 Nov 2026 (CLAUDE.md rule 9). Rawalpindi, Multan and Gilgit never appear.
  Read by node (check-content): `import type` and relative `.ts` imports only; plain strings and numbers.
*/
import type { Fact } from "../content.ts";
import type { ApplianceDef, ApplianceId, CalculatorContent, CityId, ImageRef, ProjectConfig, RoomSlot } from "../lib/calc/types.ts";
import { toolsContent } from "./tools.ts";

const SRC = "Owner decision 30 Nov 2026: starting estimate, real tariffs not yet confirmed by the client";
const est = <T>(value: T): Fact<T> => ({ value, confirmed: false, shownAsEstimate: true, source: SRC });

/** Stems whose AVIF and WebP are in public/images/calculator/. Add one after `node scripts/images.mjs calculator` has built it. */
const SHIPPED: ReadonlySet<string> = new Set<string>(["home-outside", "home-room-full", "shop-room-full", "factory-room-full", "farm-room-full"]);

/** Width and height are the built file's pixels (1194 x 896 from a 1200 x 896 render). */
const shot = (stem: string, alt: string, width = 1194, height = 896): ImageRef | null =>
  SHIPPED.has(stem) ? { stem: `/images/calculator/${stem}`, width, height, alt } : null;

const names = Object.fromEntries(toolsContent.appliances.map((a) => [a.id, a.name])) as Record<ApplianceId, string>;

/** Paste the slots scripts/room-cut.mjs prints; each cut-out's alt text is the appliance name. */
const cutOuts = (list: (Omit<RoomSlot, "image"> & { image: Omit<ImageRef, "alt"> })[]): RoomSlot[] =>
  list.map((slot) => ({ ...slot, image: { ...slot.image, alt: names[slot.appliance] } }));

const project = (
  id: ProjectConfig["id"],
  label: string,
  description: string,
  pictures: Pick<ProjectConfig, "outside" | "roomFull" | "room" | "slots">,
  bill: ProjectConfig["bill"],
  windowPoint: ProjectConfig["windowPoint"],
): ProjectConfig => ({ id, label, caption: label, description, ...pictures, windowPoint, bill });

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
    dayHoursLabel: "Day hours",
    nightHoursLabel: "Night hours",
    hoursName: "{label}, {name}",
    systemLabel: "System type",
    summaryLabel: "Your summary",
    systems: [
      { id: "on-grid", title: "On-grid", text: "Runs with the grid and cuts your bill in the daytime." },
      { id: "hybrid", title: "Hybrid", text: "Adds a battery so the evening and the load-shedding hours run on solar too." },
    ],
    batteryLine: "~{kwh} kWh battery",
    noBatteryLine: "No battery",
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
      "A house and the things you run in it",
      {
        outside: shot("home-outside", "A two-storey cream and brick house with solar panels on its flat roof in morning light"),
        roomFull: shot("home-room-full", "A cut-away living room with a kitchen corner, air conditioner, ceiling fan, TV, fridge, washing machine and other home appliances"),
        room: shot("home-room", "An empty cut-away living room for the appliances you add"),
        slots: cutOuts([]),
      },
      { min: 5000, max: 300000, step: 1000, start: 45000 },
      { x: 50, y: 52 },
    ),
    project(
      "shop",
      "Shop or office",
      "A shop, an office or both together",
      {
        outside: shot("shop-outside", "A shop and office building with solar panels on the roof in morning light"),
        roomFull: shot("shop-room-full", "A cut-away shop and office with a counter, computers, air conditioner, ceiling fan, fridges and a chest freezer"),
        room: shot("shop-room", "An empty cut-away shop and office for the appliances you add"),
        slots: cutOuts([]),
      },
      { min: 10000, max: 500000, step: 5000, start: 100000 },
      { x: 50, y: 58 },
    ),
    project(
      "factory",
      "Factory",
      "A workshop or an industrial unit",
      {
        outside: shot("factory-outside", "A factory with solar panels covering the roof in morning light"),
        roomFull: shot("factory-room-full", "A cut-away workshop with a drill press, water pump, air cooler, fans, air conditioner and a desk with a computer"),
        room: shot("factory-room", "An empty cut-away workshop for the appliances you add"),
        slots: cutOuts([]),
      },
      { min: 50000, max: 2000000, step: 10000, start: 400000 },
      { x: 50, y: 55 },
    ),
    project(
      "farm",
      "Farm (tube well)",
      "A farm with a tube well pump",
      {
        outside: shot("farm-outside", "A farm with a tube well powered by solar panels in morning light"),
        roomFull: shot("farm-room-full", "A cut-away brick farm room with a charpoy, water pump, water tank, fridge, air cooler and fans"),
        room: shot("farm-room", "An empty cut-away farm room for the appliances you add"),
        slots: cutOuts([]),
      },
      { min: 10000, max: 600000, step: 5000, start: 80000 },
      { x: 50, y: 55 },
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
