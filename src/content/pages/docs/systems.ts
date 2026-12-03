/*
  System pages: the three types (on-grid, hybrid, off-grid) and the five sizes (3, 5, 10, 15, 20 kW). Written 23 Nov 2026.
  The size pages carry price queries, but prices are banned (CLAUDE.md rule 9), so they explain what the size runs,
  how many panels and how much roof it takes, what decides the cost, and route to the sizing card and the WhatsApp quote.
  SolarLink facts (free survey, written PDF quotation, warranty) come from the Client fact sheet, 30 Nov 2026.
  Yield figures are modelled values from Global Solar Atlas (World Bank Group, ESMAP, Solargis), Lahore to Islamabad,
  per docs/research/agy-2026-11-23/sun.md. Panel maths uses 580 W panels and 2.6 m2 per panel (typical for the class).
*/
import { faq, freeSurvey, make, pics } from "./shared";
import type { PageBlock, PageDoc } from "../types";

const LASTMOD = "2026-11-23";
// The size pages carry the warranty row the client answers of 3 Dec 2026 extended.
const done = (d: PageDoc): PageDoc => ({ ...d, lastmod: d.path.endsWith("kw/") ? "2026-12-03" : LASTMOD });

const sizingBlock = (lead: string): PageBlock => ({ type: "sizing", heading: "Size it from your bill", lead });

/* ---------- Types ---------- */

const onGrid = done(make({
  path: "/solar-systems/on-grid/", kind: "system",
  title: "On Grid Solar System in Pakistan | SolarLink",
  description: "How an on grid solar system works in Pakistan, who it suits, what it needs, and how net metering fits in. SolarLink supplies and installs.",
  h1: "On-grid solar system",
  lead: "Panels and an inverter power your building and stay linked to the grid. There is no battery, so it costs the least and is the simplest design.",
  image: pics.homes,
  blocks: [
    { type: "prose", heading: "How an on-grid system works", paragraphs: [
      "Your panels make power in the day and the inverter feeds it to your building. The grid fills any gap, and at night it supplies everything. If the panels make more than you use, the extra goes out through the meter.",
      "There is no battery. The grid is your storage. That leaves very little to go wrong: panels, an inverter, cables and a structure.",
    ] },
    { type: "diagram", heading: "How the power flows", mode: "on-grid" },
    { type: "feature", heading: "On-grid in one line", text: "Solar by day, grid by night, no battery to buy or replace. It cuts your bill, but it does not keep the lights on in a power cut.", tone: "sunken" },
    { type: "prose", heading: "The catch: it switches off when the grid does", paragraphs: [
      "An on-grid inverter stops when the grid fails. This is a safety rule, so a lineman repairing the line is not put at risk. Your house stays dark in a cut, even at noon in full sun.",
      "Some homes accept this because cuts are short, and a small UPS or generator covers the gap. If your area loses power for hours, a hybrid system is the better fit.",
    ] },
    { type: "facts", heading: "Good to know", items: [
      { label: "Suits", value: "Homes and businesses with steady grid power and heavy daytime use: offices, shops, schools, clinics and houses with ACs running by day" },
      { label: "Pairs with", value: "Net metering: extra power goes to the grid and is credited, under the 2026 prosumer rules" },
      { label: "Keep in mind", value: "No backup in a cut. The inverter wears out in time, and the panels need cleaning now and then" },
      { label: "Parts", value: "Panels, structure, on-grid inverter, DC and AC cables, breakers, surge protection and earthing" },
    ] },
    { type: "prose", heading: "What it can and cannot do for your bill", paragraphs: [
      "On-grid solar replaces the units you would buy from the grid in the daytime. It cuts the costliest units first. NEPRA's residential tariff of February 2026 (S.R.O. 279(I)/2026) goes from a few rupees a unit in the protected slabs to well above Rs 40 a unit at the top for unprotected consumers. Check the current sheet for your electricity company.",
      "It does not cut fixed charges, taxes or units you use after sunset. Net billing credits exports at a lower rate than you pay for imports, as reported for the 2026 prosumer regulations. So use solar power in the building rather than exporting it.",
    ] },
    { type: "prose", heading: "What to ask in a quote", paragraphs: [
      "Ask for the inverter model and the panel's rated power. Ask who files the net metering application and whether the price includes it. Ask who comes out if the inverter fails. SolarLink inverters rated IP20 or IP21 carry 2 years on parts; IP65 or IP66 inverters carry 5 years replacement.",
    ] },
    { type: "steps", heading: "How an on-grid job runs", items: [
      { title: "Bill and roof", text: "You send a recent bill and photos of the roof." },
      { title: "Free survey and design", text: "We check the roof area, direction and shade, then choose the size and inverter. The survey is free." },
      { title: "Installation", text: "We fit the structure, panels, inverter, cables, protection and earthing." },
      { title: "Net metering", text: "We handle the application, inspection and the two-way meter." },
      { title: "Switch-on", text: "The system goes live once the meter is fitted and the agreement is signed." },
    ] },
    faq("Questions about on-grid systems", [
      ["How do I choose between the three types?", "It depends on how steady your grid is and what you must run in a cut. A steady grid and daytime use point to on-grid. Long, frequent cuts point to hybrid. No grid at all means off-grid. Send a recent bill and tell us about your power cuts, and we will advise."],
      ["Does an on-grid system work during load-shedding?", "No. The inverter shuts off when the grid fails, as a safety rule. If you need backup, add a battery and a hybrid inverter."],
      ["Do I need net metering with an on-grid system?", "The system runs without it. But without net metering you cannot legally export, and extra power earns nothing. Most owners apply."],
      ["Can I add a battery later?", "Sometimes. It is easier if you pick an upgradable or hybrid-ready inverter. Tell us when you ask for a quote."],
      ["How much roof does it need?", "About 5 to 6 square metres of panel per kW, plus some space to walk and for spacing. A 5 kW system needs roughly 30 to 35 square metres."],
    ]),
    { type: "sizing", heading: "Size it from your bill", lead: "Move the slider to see a rough system size for your bill. It is an estimate: the site survey confirms it." },
    { type: "links", heading: "Read next", items: [
      { label: "Hybrid systems", text: "Add a battery for backup in a cut.", href: "/solar-systems/hybrid/" },
      { label: "Net metering support", text: "How we file and follow the application.", href: "/services/net-metering-support/" },
      { label: "How solar works", text: "A plain guide from sunlight to the meter.", href: "/how-solar-works/" },
    ] },
  ],
  related: [{ label: "All solar systems", href: "/solar-systems/" }, { label: "Home solar", href: "/services/residential-solar/" }, { label: "Hybrid systems", href: "/solar-systems/hybrid/" }, { label: "Get a quote", href: "/get-quote/" }],
}));

const hybrid = done(make({
  path: "/solar-systems/hybrid/", kind: "system",
  title: "Hybrid Solar System in Pakistan | SolarLink",
  description: "Hybrid solar system explained for Pakistan: battery backup plus grid savings, what to put on the backup circuit, and how to size the battery.",
  h1: "Hybrid solar system",
  lead: "A hybrid inverter works with a battery. The loads you choose keep running in a power cut, and you stay linked to the grid.",
  image: pics.homes,
  blocks: [
    { type: "prose", heading: "How a hybrid system works", paragraphs: [
      "A hybrid system has panels, a hybrid inverter and a battery, and it stays connected to the grid. By day the panels run your loads and charge the battery. At night the battery runs the loads on the backup circuit.",
      "When the grid fails, the inverter disconnects and keeps the backup circuit on. It reconnects when the grid returns. That is the answer to power cuts that an on-grid system cannot give.",
    ] },
    { type: "diagram", heading: "How the power flows", mode: "hybrid" },
    { type: "feature", heading: "Hybrid in one line", text: "It saves on your bill and keeps the important things on in a cut. The extra cost is the battery.", tone: "sunken" },
    { type: "prose", heading: "The backup circuit decides everything", paragraphs: [
      "You do not back up the whole house. A backup panel usually carries lights, fans, a fridge, the router and perhaps one AC. Heavy loads like geysers, irons and extra ACs stay on the main panel.",
      "Example: lights, fans, a fridge and a router use about 600 W. Over a four hour cut that is 2.4 kWh. One inverter AC at about 1.2 kW for two hours adds 2.4 kWh. A usable battery of 5 kWh covers it. The battery backup calculator on this site does this sum for your own appliances.",
    ] },
    { type: "facts", heading: "Good to know", items: [
      { label: "Suits", value: "Areas with frequent or long power cuts; homes with a fridge, fans and a router that must not stop; small shops and clinics with a critical load" },
      { label: "Pairs with", value: "The grid for bill savings, and net metering if you want to export extra power" },
      { label: "Keep in mind", value: "A battery adds cost and wears out in time. It needs a ventilated, shaded place. Size it to your loads, not to your roof" },
      { label: "Parts", value: "Panels, structure, hybrid inverter, battery with its protection, a backup panel, cables and earthing" },
    ] },
    { type: "prose", heading: "Battery types in brief", paragraphs: [
      "Lithium iron phosphate (LiFePO4) batteries are the common choice now. They can be used deeper each day, last more cycles and need little upkeep. Lead-acid costs less to buy but is usually used shallower, and flooded types need topping up with water.",
      "Check three things on the datasheet: usable capacity in kWh, number of cycles, and maximum output in kW. A battery that holds enough energy but cannot give enough power will trip when an AC starts.",
    ] },
    { type: "prose", heading: "Hybrid and the 2026 rules", paragraphs: [
      "A hybrid system can use net metering like an on-grid one. Exports are credited at a lower rate than imports under net billing (NEPRA prosumer regulations, S.R.O. 251(I)/2026, as reported). So it can pay to charge the battery from extra solar and use it in the evening. The saving depends on your tariff and inverter settings, and we check both.",
    ] },
    { type: "steps", heading: "How a hybrid job runs", items: [
      { title: "List what must stay on", text: "Go appliance by appliance, with watts and hours. The load calculator helps." },
      { title: "Free survey", text: "We check the roof, battery spot, electrical panel and backup panel position. The survey is free." },
      { title: "Design", text: "We choose the panels, hybrid inverter, battery size and backup wiring." },
      { title: "Installation", text: "We fit the structure, panels, inverter, battery, backup circuit, earthing and protection." },
      { title: "Net metering", text: "We file it if you want to export." },
      { title: "Handover", text: "We set the battery limits, test a simulated cut and show you the app." },
    ] },
    faq("Questions about hybrid systems", [
      ["What is the difference between hybrid and on-grid?", "A hybrid system has a battery and keeps chosen loads running in a cut. An on-grid system has no battery and shuts off when the grid does."],
      ["How big a battery do I need?", "Add up the watts on the backup circuit and multiply by the hours you want covered. Then compare with the battery's usable capacity. The battery backup calculator does the sum."],
      ["Can a hybrid system run my AC at night?", "Only if the battery and inverter can supply the AC for those hours, which means a large battery. Most homes back up fans, lights and a fridge, and run the AC on the grid or by day."],
      ["Can I start on-grid and add a battery later?", "Yes, if you pick a hybrid-ready inverter at the start. It costs a little more now and saves a replacement later."],
      ["How long does a battery last?", "It depends on the battery type, how deeply you use it and the heat. Check the cycle life on the datasheet and keep it somewhere cool."],
      ["Do I still need net metering?", "Only if you want to export. A hybrid system that never exports can run without it, but check the rules for your connection."],
    ]),
    sizingBlock("Move the slider to see a rough array size for your bill. The battery is sized separately, from your backup loads."),
    { type: "links", heading: "Read next", items: [
      { label: "Battery backup calculator", text: "Work out battery size from your appliances.", href: "/tools/battery-backup-calculator/" },
      { label: "Batteries", text: "Types and how to read a datasheet.", href: "/products/batteries/" },
      { label: "On-grid systems", text: "The lower-cost design without backup.", href: "/solar-systems/on-grid/" },
    ] },
  ],
  related: [{ label: "All solar systems", href: "/solar-systems/" }, { label: "Home solar", href: "/services/residential-solar/" }, { label: "On-grid systems", href: "/solar-systems/on-grid/" }, { label: "Get a quote", href: "/get-quote/" }],
}));

const offGrid = done(make({
  path: "/solar-systems/off-grid/", kind: "system",
  title: "Off Grid Solar System in Pakistan | SolarLink",
  description: "Off grid solar systems for farms, remote houses and sites with no grid: panels, battery bank and inverter, sized to the whole load including the night.",
  h1: "Off-grid solar system",
  lead: "A system with no grid connection. Panels, a battery bank and an inverter supply everything.",
  image: pics.farms,
  blocks: [
    { type: "prose", heading: "How an off-grid system works", paragraphs: [
      "Panels charge a battery bank through a charge controller, or through the inverter if it has one built in. The inverter turns battery power into power for the building. Everything you use, day and night, comes from the panels and batteries.",
      "There is no grid to fall back on, so the design must be careful. A battery that is too small means lights out at two in the morning. Panels that are too few mean the battery never fills in December. So we size for the worst month, not the average.",
    ] },
    { type: "diagram", heading: "How the power flows", mode: "off-grid" },
    { type: "feature", heading: "Off-grid in one line", text: "Power where the grid does not reach, and it has to last through the night too.", tone: "sunken" },
    { type: "prose", heading: "Sizing from the worst month", paragraphs: [
      "Global Solar Atlas puts daily sunshine at a good tilt in Lahore at about 3.5 kWh per square metre in January and 6.3 in May. Islamabad and Sargodha are similar. A system sized for May falls short in winter. One sized for January wastes a lot in spring.",
      "So we pick the worst month you cannot live without, and you may keep a generator for the odd bad week. The steps: list every load with watts and hours, add up the daily kWh, size the battery for the night plus a day or more, then size the panels to recharge it.",
    ] },
    { type: "facts", heading: "Good to know", items: [
      { label: "Suits", value: "Farms, remote houses and cabins, pumps, communication sites and anywhere the grid does not reach or costs too much to extend" },
      { label: "Pairs with", value: "A generator as a rare backup, and efficient loads: DC or inverter appliances, LED lights, a chest freezer instead of an upright" },
      { label: "Keep in mind", value: "It must cover the whole load including the nights, so it is the largest design for the power you use" },
      { label: "Parts", value: "Panels, structure, charge controller or off-grid inverter, battery bank, protection, cables and earthing" },
    ] },
    { type: "prose", heading: "Battery bank and voltage", paragraphs: [
      "Off-grid banks are usually 24 V or 48 V. Higher voltage means less current and thinner, cheaper cable. The bank holds the night plus some days of reserve. Lithium iron phosphate can be used deeper each day. Lead-acid is cheaper to buy and heavier to carry.",
      "Watch heavy loads that start with a jolt. A motor that draws three times its rated power at start-up, or a kettle that pulls 2 kW, can trip a small inverter. We size the inverter for the biggest start-up, not only the daily energy.",
    ] },
    { type: "prose", heading: "Water pumping is a special case", paragraphs: [
      "A solar tubewell is off-grid, but it usually needs no batteries. The pump runs from the sun and the water is stored in a tank or channel. That costs less than storing electricity. See the farms page.",
    ] },
    { type: "steps", heading: "How an off-grid job runs", items: [
      { title: "Load list", text: "List every appliance, its watts, the hours you use it and whether it has a start-up jolt." },
      { title: "Free survey", text: "We check the site, shade, battery spot and cable runs. The survey is free." },
      { title: "Design", text: "We choose the battery size and voltage, panels, charge controller, inverter and protection." },
      { title: "Installation", text: "We fit the structure, panels, controller, batteries, inverter, earthing and a labelled disconnect." },
      { title: "Commissioning", text: "We test charging and loads, and tell you what to switch off in a poor week." },
    ] },
    faq("Questions about off-grid systems", [
      ["How much does an off-grid system cost compared with on-grid?", "More per kW of load, because it needs a battery bank and bigger panels to cover the nights. We quote after seeing your load list."],
      ["Can an off-grid system run an air conditioner?", "Yes, with a big enough inverter and battery. But an AC is the load that makes a system too costly. Consider a fan, evaporative cooling or an AC used only by day."],
      ["Do I need a generator as well?", "Not always. A generator is a common backup for the odd week of cloud or smog in winter."],
      ["Can I connect it to the grid later?", "You would need a different inverter for a grid-tied or hybrid design. It is simpler to plan for it now if the grid is coming."],
      ["How long do the batteries last?", "It depends on the battery type, how deeply you use it and the heat. Check the cycle life on the datasheet."],
    ]),
    { type: "links", heading: "Read next", items: [
      { label: "Solar for farms and tubewells", text: "Pumps that run directly from the sun.", href: "/services/agricultural-solar/" },
      { label: "Batteries", text: "Types and how to compare them.", href: "/products/batteries/" },
      { label: "Load calculator", text: "Add up your appliances.", href: "/tools/load-calculator/" },
      { label: "Hybrid systems", text: "If the grid is near, consider this first.", href: "/solar-systems/hybrid/" },
    ] },
  ],
  related: [{ label: "All solar systems", href: "/solar-systems/" }, { label: "Farm solar", href: "/services/agricultural-solar/" }, { label: "Batteries", href: "/products/batteries/" }, { label: "Get a quote", href: "/get-quote/" }],
}));

/* ---------- Sizes ---------- */

type Size = {
  kw: number;
  panels: number;
  panelKw: string; // installed panel rating, kW
  panelM2: number;
  roofM2: string;
  yearly: string; // kWh a year, Lahore to Islamabad modelled
  daily: string; // units a day
  monthly: string;
  suits: string;
  runs: string;
  electrical: string;
  fit: string; // paragraph on what sizing rule applies
  image: PageDoc["image"];
  faqs: [string, string][];
  next: [number, number];
};

const data: Size[] = [
  {
    kw: 3, panels: 6, panelKw: "3.48", panelM2: 16, roofM2: "20 to 25", yearly: "4,400 to 4,700", daily: "12 to 13", monthly: "370 to 390",
    suits: "A small to medium house that uses around 300 to 400 units a month. The bill comes mostly from fans, lights, a fridge and one or two ACs on a single-phase connection.",
    runs: "In the daytime it runs a fridge, washing machine, lights, fans, TV, router and one 1 ton inverter AC together. The grid covers the rest. A 3 kW system does not run three ACs on its own.",
    electrical: "Most 3 kW homes have a single-phase supply. For net metering, the sanctioned load on your meter must be at least the system size. A house with a small sanctioned load may need to raise it first. A 3 kW array fits a single-phase on-grid or hybrid inverter.",
    fit: "At this size the limit is rarely the roof. It is your bill and sanctioned load. It is a good first step into solar for a house with moderate use. Adding a 5 kWh battery (hybrid) is a common way to keep fans, lights and a fridge on in a cut.",
    image: pics.homes, next: [5, 10],
    faqs: [
      ["How many units does a 3 kW system make?", "A well-placed fixed array in Lahore, Sargodha and Islamabad is modelled at roughly 1,466 to 1,559 kWh per kW a year (Global Solar Atlas). That is about 4,400 to 4,700 kWh from 3 kW, or 12 to 13 units a day on average. Dust, shade and heat lower real output, and winter days make far less than May."],
      ["Can a 3 kW system run an AC?", "Yes, one inverter AC of 1 to 1.5 ton in the daytime. It will not run two or three ACs alone."],
      ["Is 3 kW enough for my house?", "If you use about 300 to 400 units a month, it can cover most of it. If you use more, you likely need a bigger system. Send a bill and we will compare."],
    ],
  },
  {
    kw: 5, panels: 9, panelKw: "5.22", panelM2: 23, roofM2: "30 to 35", yearly: "7,300 to 7,800", daily: "20 to 21", monthly: "610 to 650",
    suits: "A medium house using about 500 to 700 units a month, with two or three ACs in summer. Also a small shop or office with steady daytime use.",
    runs: "In the sun, two inverter ACs along with normal household use, or a shop's lights, cooler, fridge and computer. At night everything runs on the grid unless you add a battery.",
    electrical: "A 5 kW system can use a single-phase inverter on many connections. Some electricity companies prefer three-phase above a certain size. Check the sanctioned load on your bill: under the 2026 prosumer rules the system cannot exceed it (S.R.O. 251(I)/2026, as reported).",
    fit: "Most houses with a summer bill spike end up at this size. It is big enough to take off the top slab and small enough for a normal roof. Plan for about 30 to 35 square metres of clear, unshaded roof.",
    image: pics.homes, next: [3, 10],
    faqs: [
      ["How many units does a 5 kW system make?", "Roughly 7,300 to 7,800 kWh a year in modelled conditions (Global Solar Atlas, optimal tilt). That is about 20 to 21 units a day on average. Real roofs make less, and December makes far less than May."],
      ["How many panels is 5 kW?", "Nine panels of 580 W, which is 5.22 kW of panels. Eight is 4.64 kW. The inverter is matched to it, usually at 5 kW."],
      ["Can a 5 kW system run my ACs?", "It can run two inverter ACs in the daytime along with your other loads. At night they run on the grid, or on a battery if you add one."],
      ["Do I need a hybrid inverter at 5 kW?", "Only if you want backup in a cut. For bill savings alone, an on-grid inverter does the job and costs less."],
    ],
  },
  {
    kw: 10, panels: 18, panelKw: "10.44", panelM2: 47, roofM2: "60 to 70", yearly: "14,700 to 15,600", daily: "40 to 43", monthly: "1,220 to 1,300",
    suits: "A large house using about 1,000 to 1,300 units a month. Also a shop, clinic, school or small office with heavy daytime use.",
    runs: "In the sun, four or five ACs plus the rest of a large household, or a small workshop's machines and lights. A backup battery would be sized separately for the loads you choose.",
    electrical: "At 10 kW most connections are three-phase, and a three-phase inverter is the usual choice. The sanctioned load must cover the system. If your roof faces different directions, an inverter with two inputs, one per roof face, uses it better than a single string.",
    fit: "This is where roof area starts to matter. You need 60 to 70 square metres of clear roof. A double-storey house may have to split the panels across two roofs. Check shade from water tanks, staircases and neighbours' buildings, because one shaded panel can lower the output of the whole string.",
    image: pics.business, next: [5, 15],
    faqs: [
      ["How many units does a 10 kW system make?", "About 14,700 to 15,600 kWh a year for a well-placed fixed array (Global Solar Atlas), or roughly 40 to 43 units a day on average. Real output depends on shade, dust and the inverter."],
      ["How much roof does 10 kW need?", "Eighteen panels of 580 W cover about 47 square metres. With walkways and row spacing, plan for 60 to 70 square metres."],
      ["Is it three-phase?", "Usually. Confirm with your meter and your electricity company, and size the inverter to match."],
      ["Will it need a transformer check for net metering?", "Yes. Your electricity company checks the transformer on your feeder before it approves the connection. As reported, the cap is 80 percent of the transformer rating across all systems on it."],
    ],
  },
  {
    kw: 15, panels: 26, panelKw: "15.08", panelM2: 68, roofM2: "85 to 105", yearly: "22,000 to 23,400", daily: "60 to 64", monthly: "1,830 to 1,950",
    suits: "A very large house, guest house, small hotel or clinic. Also a mid-sized shop or office floor using about 1,500 to 2,000 units a month.",
    runs: "Most of the daytime load of a big household with several ACs, or a business with refrigeration, lights and equipment. Heavy industrial machines need a closer look at their start-up current.",
    electrical: "Three-phase, with a three-phase inverter or two smaller ones. At this size the cable runs, distribution board capacity and earthing must be designed with care. The sanctioned load must be at least the system size.",
    fit: "Because the system is large, we check the structure and the roof: concrete slab or sheet, wind load and the slope direction. A 15 kW business site tends to use most of the power on the spot, so exports matter less.",
    image: pics.business, next: [10, 20],
    faqs: [
      ["How many units does a 15 kW system make?", "Roughly 22,000 to 23,400 kWh a year in modelled conditions (Global Solar Atlas), or around 60 to 64 units a day on average. Real output is lower."],
      ["How many panels is 15 kW?", "Twenty-six panels of 580 W, which is 15.08 kW of panels, covering about 68 square metres."],
      ["Is 15 kW a home or commercial system?", "Both. A large house or a business can be this size. It matters for your tariff category, so check how your connection is billed."],
      ["Do I need approval above 15 kW?", "A net metering application is needed at any size. The regulator's extra approval rules depend on size and changed during 2026, so we check the current text when we file."],
    ],
  },
  {
    kw: 20, panels: 35, panelKw: "20.30", panelM2: 91, roofM2: "115 to 140", yearly: "29,300 to 31,200", daily: "80 to 85", monthly: "2,440 to 2,600",
    suits: "A commercial building, school, factory floor with moderate load, large farmhouse or mixed-use building using about 2,000 to 2,800 units a month.",
    runs: "The daytime load of most medium commercial sites: ACs, lights, refrigeration, computers and small machines. For motors and heavy plant, demand in kW matters more than units.",
    electrical: "Three-phase, usually two or three inverters or one larger unit. It needs proper protection on both sides and a measured earth. The main panel, cable size and transformer must all take the extra current. The sanctioned load must be at least 20 kW.",
    fit: "At 115 to 140 square metres of roof, this is a project with a structure check, a layout drawing and a shutdown plan for the connection. Monitoring each inverter pays off at this size, because one weak string can go unnoticed for months.",
    image: pics.business, next: [15, 10],
    faqs: [
      ["How many units does a 20 kW system make?", "Roughly 29,300 to 31,200 kWh a year in modelled conditions (Global Solar Atlas), or about 80 to 85 units a day on average. Plan on less after shade, dust and heat."],
      ["How much roof does 20 kW need?", "Thirty-five panels of 580 W cover about 91 square metres. With spacing and walkways, plan for 115 to 140 square metres."],
      ["Does a 20 kW system need a load-flow study?", "As reported, a load-flow study is required from 250 kW. Below that, the electricity company checks the transformer capacity. Confirm with them for your feeder."],
      ["Should I add a battery?", "Only if an outage costs you more than the battery would. Most 20 kW systems are on-grid. A battery on one critical circuit is the usual compromise."],
    ],
  },
];

const size = (s: Size): PageDoc => {
  const { kw } = s;
  return done(make({
    path: `/solar-systems/${kw}kw/`, kind: "system",
    title: `${kw}kW Solar System Price in Pakistan | SolarLink`,
    description: `What a ${kw}kW solar system runs: about ${s.panels} panels, ${s.roofM2} m2 of roof, ${s.daily} units a day. What sets the price, and how to get a quote.`,
    h1: `${kw} kW solar system`,
    lead: `A ${kw} kW system means panels that add up to ${kw} kW: about ${s.panels} panels of 580 W. We do not print a price here, because it depends on your roof, inverter and battery. This page shows what the size does and what changes the cost.`,
    image: s.image,
    blocks: [
      { type: "facts", heading: "At a glance", items: [
        { label: "Rated size", value: `${kw} kW` },
        { label: "Panels at 580 W", value: `${s.panels} (${s.panelKw} kW of panels)` },
        { label: "Panel area", value: `About ${s.panelM2} square metres` },
        { label: "Roof to plan for", value: `${s.roofM2} square metres of clear roof` },
        { label: "Output, modelled", value: `${s.daily} units a day on average, ${s.yearly} kWh a year` },
        { label: "System types", value: "On-grid, hybrid or off-grid" },
        freeSurvey,
        { label: "Price", value: "Quoted in a written PDF quotation after the survey" },
        { label: "Warranty", value: "Panels: 12 years product, 25 years performance. Inverters: IP20/21 2 years parts, IP65/66 5 years replacement. Lithium-ion batteries: at least 5 years replacement. Installation work: 60 to 180 days, by system size" },
      ] },
      { type: "prose", heading: `What a ${kw} kW system suits`, paragraphs: [s.suits, s.runs] },
      { type: "prose", heading: "What it makes, and what that depends on", paragraphs: [
        `Global Solar Atlas (World Bank Group and Solargis) models a fixed array at a good tilt at about 1,466 kWh per kW a year in Lahore, 1,513 in Sargodha and 1,559 in Islamabad. For ${kw} kW that is ${s.yearly} kWh a year, or about ${s.monthly} units a month. Spring is strongest, December and January weakest.`,
        "Treat it as a ceiling, not a promise. Shade, dust, cable loss and heat take some away. After installation, the inverter's monitoring screen shows the real figure.",
      ] },
      { type: "prose", heading: "Panels, roof and wiring", paragraphs: [
        `${s.panels} panels of 580 W is ${s.panelKw} kW of panels, a little above ${kw} kW. The inverter is chosen to suit. Each panel is about 2.6 square metres, so about ${s.panelM2} square metres in all. With walkways for cleaning and row spacing, plan for ${s.roofM2} square metres of clear roof. Check the datasheet of the panel actually quoted.`,
        s.electrical,
      ] },
      { type: "prose", heading: "How it fits", paragraphs: [s.fit] },
      { type: "prose", heading: "What decides the cost", paragraphs: [
        "The price moves with a few choices. The inverter: on-grid costs least, hybrid more. The battery, if any, is often the biggest line. Then the panels, the roof structure, the cables and protection, and the net metering fees.",
        "Market rates for panels and inverters change, so last year's figure may not hold. That is why SolarLink gives a written price for your site, not a number on a web page.",
      ] },
      { type: "feature", heading: "Get the number for your house", text: "Use the card below to turn your bill into a rough size, then send it on WhatsApp. We confirm the size at a site survey and send a written PDF quotation. The survey is free.", tone: "night" },
      sizingBlock(`Move the slider to your bill. If it lands near ${kw} kW, this is the right page. If not, the card shows which size to read.`),
      { type: "steps", heading: "From bill to switch-on", items: [
        { title: "Send a bill", text: "Send a photo of a recent bill, and roof photos if you have them." },
        { title: "Free survey", text: "We check the roof, shade, electrical panel and meter, and confirm the size. The survey is free." },
        { title: "Written PDF quotation", text: "You get the system size, equipment list and price, so you can compare line by line." },
        { title: "Installation", text: "We fit the structure, panels, inverter, cables, protection and earthing, and test before handover." },
        { title: "Net metering", text: "We prepare and file the application with your electricity company." },
      ] },
      faq(`Questions about a ${kw} kW system`, [
        ...s.faqs,
        [`What is the price of a ${kw} kW solar system in Pakistan?`, "It depends on the inverter type, battery, panels, roof work and paperwork, so one figure would mislead. Use the sizing card or send a recent bill on WhatsApp, and you will get a written quote for your site."],
        ["Does it need a battery?", "Only if you want backup in a power cut. An on-grid system has none and costs less."],
      ]),
      { type: "links", heading: "Other sizes and guides", items: [
        { label: `${s.next[0]} kW system`, text: "The next size to compare.", href: `/solar-systems/${s.next[0]}kw/` },
        { label: `${s.next[1]} kW system`, text: "Another common size.", href: `/solar-systems/${s.next[1]}kw/` },
        { label: "Solar calculator", text: "Work out size from units or rupees.", href: "/solar-calculator/" },
        { label: "Load calculator", text: "Add up what you want to run.", href: "/tools/load-calculator/" },
      ] },
    ],
    related: [{ label: "On-grid systems", href: "/solar-systems/on-grid/" }, { label: "Hybrid systems", href: "/solar-systems/hybrid/" }, { label: "All solar systems", href: "/solar-systems/" }, { label: "Get a quote", href: "/get-quote/" }],
  }));
};

export const systems: PageDoc[] = [onGrid, hybrid, offGrid, ...data.map(size)];
