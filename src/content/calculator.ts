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
const SHIPPED: ReadonlySet<string> = new Set<string>(["home-outside", "shop-outside", "factory-outside", "farm-outside", "home-room-full", "shop-room-full", "factory-room-full", "farm-room-full", "home-room", "shop-room", "factory-room", "farm-room"]);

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
    clearAppliances: "Clear",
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
    clearAppliances: "Clear all appliances",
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
        slots: cutOuts([
          { appliance: "ac-15", image: { stem: "/images/calculator/home-room-ac-15", width: 175, height: 94 }, box: { left: 11.667, top: 27.222, width: 14.583, height: 10.444 } },
          { appliance: "ceiling-fan", image: { stem: "/images/calculator/home-room-ceiling-fan", width: 163, height: 105 }, box: { left: 40.917, top: 22, width: 13.583, height: 11.667 } },
          { appliance: "tv", image: { stem: "/images/calculator/home-room-tv", width: 164, height: 164 }, box: { left: 20.667, top: 34.556, width: 13.667, height: 18.222 } },
          { appliance: "router", image: { stem: "/images/calculator/home-room-router", width: 64, height: 55 }, box: { left: 37, top: 35.111, width: 5.333, height: 6.111 } },
          { appliance: "refrigerator", image: { stem: "/images/calculator/home-room-refrigerator", width: 207, height: 292 }, box: { left: 54.25, top: 30.889, width: 17.25, height: 32.444 } },
          { appliance: "washer", image: { stem: "/images/calculator/home-room-washer", width: 127, height: 171 }, box: { left: 62.75, top: 45.778, width: 10.583, height: 19 } },
          { appliance: "microwave", image: { stem: "/images/calculator/home-room-microwave", width: 105, height: 100 }, box: { left: 73.25, top: 45.889, width: 8.75, height: 11.111 } },
          { appliance: "led-bulb", image: { stem: "/images/calculator/home-room-led-bulb", width: 106, height: 112 }, box: { left: 82, top: 47.222, width: 8.833, height: 12.444 } },
          { appliance: "iron", image: { stem: "/images/calculator/home-room-iron", width: 40, height: 54 }, box: { left: 73.75, top: 57.667, width: 3.333, height: 6 } },
          { appliance: "pedestal-fan", image: { stem: "/images/calculator/home-room-pedestal-fan", width: 186, height: 190 }, box: { left: 9, top: 50.889, width: 15.5, height: 21.111 } },
          { appliance: "laptop", image: { stem: "/images/calculator/home-room-laptop", width: 111, height: 93 }, box: { left: 28, top: 53.333, width: 9.25, height: 10.333 } },
          { appliance: "dispenser", image: { stem: "/images/calculator/home-room-dispenser", width: 355, height: 240 }, box: { left: 26.167, top: 64.667, width: 29.583, height: 26.667 } },
        ]),
      },
      { min: 5000, max: 300000, step: 1000, start: 45000 },
      { x: 50, y: 52 },
    ),
    project(
      "shop",
      "Shop or office",
      "A shop, an office or both together",
      {
        outside: shot("shop-outside", "A wide two-storey cream and brick commercial block with three glass shopfronts under awnings, upper-floor windows and rows of solar panels on its flat roof, facing a street in morning light"),
        roomFull: shot("shop-room-full", "A cut-away shop and office with a counter, computers, air conditioner, ceiling fan, fridges and a chest freezer"),
        room: shot("shop-room", "An empty cut-away shop and office for the appliances you add"),
        slots: cutOuts([
          { appliance: "ac-15", image: { stem: "/images/calculator/shop-room-ac-15", width: 156, height: 118 }, box: { left: 26.25, top: 20.556, width: 13, height: 13.111 } },
          { appliance: "ceiling-fan", image: { stem: "/images/calculator/shop-room-ceiling-fan", width: 168, height: 108 }, box: { left: 42, top: 26.778, width: 14, height: 12 } },
          { appliance: "led-tube", image: { stem: "/images/calculator/shop-room-led-bulb", width: 139, height: 79 }, box: { left: 62.25, top: 24.333, width: 11.583, height: 8.778 } },
          { appliance: "router", image: { stem: "/images/calculator/shop-room-router", width: 66, height: 54 }, box: { left: 36.833, top: 43.111, width: 5.5, height: 6 } },
          { appliance: "refrigerator", image: { stem: "/images/calculator/shop-room-refrigerator", width: 181, height: 282 }, box: { left: 14.667, top: 42, width: 15.083, height: 31.333 } },
          { appliance: "freezer", image: { stem: "/images/calculator/shop-room-freezer", width: 211, height: 195 }, box: { left: 58.75, top: 46.333, width: 17.583, height: 21.667 } },
          { appliance: "dispenser", image: { stem: "/images/calculator/shop-room-dispenser", width: 109, height: 201 }, box: { left: 76.25, top: 49.556, width: 9.083, height: 22.333 } },
          { appliance: "desktop", image: { stem: "/images/calculator/shop-room-desktop", width: 171, height: 121 }, box: { left: 32.667, top: 55.667, width: 14.25, height: 13.444 } },
          { appliance: "laptop", image: { stem: "/images/calculator/shop-room-laptop", width: 79, height: 85 }, box: { left: 59.667, top: 62.556, width: 6.583, height: 9.444 } },
        ]),
      },
      { min: 10000, max: 500000, step: 5000, start: 100000 },
      { x: 50, y: 65 },
    ),
    project(
      "factory",
      "Factory",
      "A workshop or an industrial unit",
      {
        outside: shot("factory-outside", "A walled brick and cream factory with a glass corner front, shuttered loading doors, a paved yard and rows of solar panels on its roof in hazy morning light"),
        roomFull: shot("factory-room-full", "A cut-away workshop with a drill press, water pump, air cooler, fans, air conditioner and a desk with a computer"),
        room: shot("factory-room", "An empty cut-away workshop for the appliances you add"),
        slots: cutOuts([
          { appliance: "led-tube", image: { stem: "/images/calculator/factory-room-led-bulb", width: 173, height: 96 }, box: { left: 18.5, top: 25.889, width: 14.417, height: 10.667 } },
          { appliance: "ceiling-fan", image: { stem: "/images/calculator/factory-room-ceiling-fan", width: 162, height: 106 }, box: { left: 44.5, top: 25.444, width: 13.5, height: 11.778 } },
          { appliance: "ac-15", image: { stem: "/images/calculator/factory-room-ac-15", width: 156, height: 116 }, box: { left: 70.75, top: 27, width: 13, height: 12.889 } },
          { appliance: "pump", image: { stem: "/images/calculator/factory-room-pump", width: 184, height: 102 }, box: { left: 42.5, top: 42.333, width: 15.333, height: 11.333 } },
          { appliance: "desktop", image: { stem: "/images/calculator/factory-room-desktop", width: 127, height: 120 }, box: { left: 68, top: 45.222, width: 10.583, height: 13.333 } },
          { appliance: "dispenser", image: { stem: "/images/calculator/factory-room-dispenser", width: 181, height: 190 }, box: { left: 71.667, top: 49.222, width: 15.083, height: 21.111 } },
          { appliance: "air-cooler", image: { stem: "/images/calculator/factory-room-air-cooler", width: 169, height: 188 }, box: { left: 38.667, top: 59.222, width: 14.083, height: 20.889 } },
          { appliance: "pedestal-fan", image: { stem: "/images/calculator/factory-room-pedestal-fan", width: 155, height: 198 }, box: { left: 52.667, top: 59.556, width: 12.917, height: 22 } },
        ]),
      },
      { min: 50000, max: 2000000, step: 10000, start: 400000 },
      { x: 55, y: 60 },
    ),
    project(
      "farm",
      "Farm (tube well)",
      "A farm with a tube well pump",
      {
        outside: shot("farm-outside", "A brick tube-well pump house in green fields, with a pump seen through its large window, water pouring from a pipe into a concrete channel and a ground-mounted solar array beside it in hazy morning light"),
        roomFull: shot("farm-room-full", "A cut-away brick farm room with a charpoy, water pump, water tank, fridge, air cooler and fans"),
        room: shot("farm-room", "An empty cut-away farm room for the appliances you add"),
        slots: cutOuts([
          { appliance: "led-bulb", image: { stem: "/images/calculator/farm-room-led-bulb", width: 66, height: 92 }, box: { left: 28, top: 24, width: 5.5, height: 10.222 } },
          { appliance: "ceiling-fan", image: { stem: "/images/calculator/farm-room-ceiling-fan", width: 201, height: 122 }, box: { left: 42.667, top: 23.556, width: 16.75, height: 13.556 } },
          { appliance: "refrigerator", image: { stem: "/images/calculator/farm-room-refrigerator", width: 202, height: 353 }, box: { left: 58.417, top: 34.444, width: 16.833, height: 39.222 } },
          { appliance: "pump", image: { stem: "/images/calculator/farm-room-pump", width: 330, height: 240 }, box: { left: 17.5, top: 45.667, width: 27.5, height: 26.667 } },
          { appliance: "air-cooler", image: { stem: "/images/calculator/farm-room-air-cooler", width: 160, height: 231 }, box: { left: 75.167, top: 47.222, width: 13.333, height: 25.667 } },
          { appliance: "pedestal-fan", image: { stem: "/images/calculator/farm-room-pedestal-fan", width: 109, height: 224 }, box: { left: 45, top: 64.667, width: 9.083, height: 24.889 } },
        ]),
      },
      { min: 10000, max: 600000, step: 5000, start: 80000 },
      { x: 50, y: 54 },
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
