/*
  The five service pages. Written 23 Nov 2026. Every doc stays confirmed:false until the client signs off.
  Public facts (sun yield, NEPRA rules) name their source in the text. SolarLink facts (size ranges, free survey, PDF
  quotation, warranty, brands, payment, 110 MW, since 2018) come from the Client fact sheet, 30 Nov 2026; install time,
  work and battery warranty, maintenance plans and card payment from the Client answers, 3 Dec 2026 (growth/Documents/SolarLink Fact Sheet and Answers from client - 3 Dec.pdf). No price,
  rating or licence claim appears here; the sizing card and WhatsApp quote carry the price conversation.
*/
import { faq, freeSurvey, make, pics } from "./shared";
import type { PageBlock } from "../types";

const LASTMOD = "2026-11-23";
/** Pages the client answers of 3 Dec 2026 changed (install time, warranty, maintenance, payment). */
const ANSWERED = ["/services/residential-solar/", "/services/commercial-solar/", "/services/industrial-solar/"];
const stamp = <T extends ReturnType<typeof make>>(d: T): T => ({ ...d, lastmod: ANSWERED.includes(d.path) ? "2026-12-03" : LASTMOD });

const sizing = (lead = "Move the slider to see a rough system size for your bill. It is an estimate. The site survey confirms it."): PageBlock => ({ type: "sizing", heading: "Size it from your bill", lead });
const flow = (mode: "on-grid" | "hybrid" | "off-grid", heading = "How the power flows"): PageBlock => ({ type: "diagram", heading, mode });

const sunNote = "Global Solar Atlas (World Bank Group, ESMAP, Solargis) says a well-placed fixed array makes about 1,466 kWh per kW a year in Lahore, 1,513 in Sargodha and 1,559 in Islamabad. A real roof with shade and dust makes less.";

export const services = [
  stamp(make({
    path: "/services/residential-solar/", kind: "service",
    title: "Residential Solar Systems for Homes in Pakistan | SolarLink",
    description: "Residential solar for homes in Lahore, Islamabad and Sargodha: sized from your bill and roof, supplied and installed, net metering filed for you.",
    h1: "Solar for your home",
    lead: "A solar system sized to your electricity bill and your roof, from 1.2 kW to 25 kW. SolarLink supplies and installs it, and files your net metering papers.",
    image: pics.homes,
    blocks: [
      { type: "prose", heading: "Why homes in Pakistan go solar", paragraphs: [
        "Home bills use slabs. The more units you use, the higher the rate on the extra ones. Solar replaces those costly units first. A hybrid system also keeps chosen lights and fans on in a power cut.",
        "The sun is strong enough. " + sunNote,
      ] },
      { type: "prose", heading: "What the slabs mean for your bill", paragraphs: [
        "Under NEPRA's February 2026 tariff (S.R.O. 279(I)/2026), a home under 5 kW of sanctioned load, not in the protected group, pays Rs 22.44 a unit for the first 100 units. Above 700 units it pays Rs 47.20 a unit, before fuel adjustments and taxes. Rates change, so check your electricity company's current sheet.",
        "A home using 900 units pays the top rate on its last 200. Solar removes those units first. So the same system saves more rupees for a 900-unit home than a 300-unit home. Ask for the saving to be worked out slab by slab, from your own bill.",
      ] },
      { type: "prose", heading: "What a home system is made of", paragraphs: [
        "Panels turn sunlight into direct current (DC). An inverter changes it to the alternating current (AC) your house uses. A frame holds the panels at a fixed tilt. Cables, breakers, surge protection and earthing keep it safe. A hybrid system adds a battery and a hybrid inverter.",
        "SolarLink supplies and installs the whole set. You deal with one company for the equipment, the roof work and the grid paperwork.",
      ] },
      { type: "feature", heading: "A system sized to your house, not a package", text: "Two homes with the same bill can need different systems, because roofs and shade differ. We size from your bills and your roof.", image: pics.homes, tone: "sunken" },
      { type: "steps", heading: "From first message to switch-on", items: [
        { title: "Send a recent bill", text: "Send a photo of your last bill, or your units for the last six months. More months give a better answer." },
        { title: "Tell us what you want from it", text: "Do you want a lower bill only, or backup in power cuts too? This decides between on-grid and hybrid." },
        { title: "Free site survey", text: "An engineer checks your roof, shade, structure, electrical panel and meter, then sizes the system. The survey is free." },
        { title: "Written PDF quotation", text: "You get the system size, equipment list and price in a written PDF. You can compare it line by line with other quotes." },
        { title: "Supply and installation", text: "We install the structure, panels, inverter, cables, protection and earthing, then test everything." },
        { title: "Net metering", text: "We file the application with your electricity company and follow it through inspection and the meter change." },
        { title: "Handover", text: "We show you how to read the inverter app, what to clean, and what to do if something trips." },
      ] },
      { type: "facts", heading: "What SolarLink offers for homes", items: [
        { label: "Home system sizes", value: "1.2 kW to 25 kW" },
        { label: "System types", value: "On-grid, hybrid and off-grid" },
        freeSurvey,
        { label: "Quotation", value: "Written, as a PDF" },
        { label: "Payment", value: "Cash, bank transfer, cheque, online transfer or card machine" },
        { label: "Panel warranty", value: "12 years product, 25 years performance" },
        { label: "Inverter warranty", value: "IP20/21: 2 years parts. IP65/66: 5 years replacement" },
        { label: "Lithium-ion battery warranty", value: "At least 5 years, replacement. Some combinations up to 10 years" },
        { label: "Installation work warranty", value: "60 to 180 days, by system size" },
      ] },
      { type: "facts", heading: "Rough size by monthly units", items: [
        { label: "300 units a month", value: "About 3 kW, 6 panels of 580 W" },
        { label: "600 units a month", value: "About 5.5 kW, 10 panels" },
        { label: "1,000 units a month", value: "About 9 kW, 16 panels" },
        { label: "1,500 units a month", value: "About 13 kW, 23 panels" },
        { label: "2,000 units a month", value: "About 17.5 kW, 31 panels" },
      ] },
      { type: "prose", heading: "How to read that table", paragraphs: [
        "These sizes cover all of the month's units. They assume 5 sun hours a day, 78 percent of rated output reaching your meter, and 580 W panels. Many homes go smaller because of roof space, sanctioned load or budget.",
        "Under the 2026 NEPRA prosumer rules (S.R.O. 251(I)/2026, notified 9 February 2026), a new grid-connected system cannot be bigger than your sanctioned load. You may need a load increase first. Check nepra.org.pk. Your electricity company confirms the figure for your meter.",
      ] },
      flow("hybrid", "How a hybrid home system moves power"),
      { type: "prose", heading: "On-grid or hybrid for a house", paragraphs: [
        "An on-grid system is panels, an on-grid inverter and the grid. It costs less than a battery system. When the grid goes down, it shuts off by design, even at noon. This is a safety rule, not a fault.",
        "A hybrid system adds a battery and a hybrid inverter. Chosen loads (lights, fans, a fridge, the router, sometimes one AC) keep running in a cut. It costs more, and the battery wears out in time. Our battery backup calculator and the guide on on-grid, hybrid and off-grid explain more.",
      ] },
      { type: "prose", heading: "What good equipment means", paragraphs: [
        "Ask for the panel and inverter datasheets in the quote. Check the rated power, efficiency and test standards. Pick brands the maker supports in Pakistan, because service matters more in year seven than today.",
        "SolarLink sells panels from Canadian, Jinko, JA, LONGi, Risen, Trina, Jolywood, Aiko and Astronergy, and inverters from Huawei, Sungrow, GoodWe, Growatt, Solis, Solax, Inverex, Solarmax, Maxpower, Infinix, Fronus, Crown and Coretech. It is an authorised distributor for Fronus, Solarmax, Infinix and Maxpower, among other brands, and a Growatt Platinum Partner for 2026. You should be able to read each model number on your quote and on the box.",
      ] },
      { type: "prose", heading: "What to expect on installation day", paragraphs: [
        "The crew fixes the structure first, then the panels. Then they run DC cables to the inverter and AC cables to your distribution board. Earthing and surge protection go in before switch-on. Tell us early if a baby sleeps by day.",
        "Before leaving, we test the system and show you the monitoring screen. The schedule for your house is written in the proposal.",
      ] },
      { type: "prose", heading: "Cleaning and upkeep", paragraphs: [
        "Dust is the main loss in Punjab. Rinse the panels with clean water early in the morning or after sunset, when the glass is cool. Never spray cold water on hot glass. Check the daily generation in the inverter app. A sudden drop on a clear day means something needs checking.",
        "SolarLink offers after-installation maintenance and solar panel washing, on monthly and yearly plans.",
      ] },
      sizing(),
      faq("Questions about home solar", [
        ["How much does a residential solar system cost in Pakistan?", "It depends on the size, equipment, battery and roof work. We do not show a price here, because a 5 kW on-grid and a 5 kW hybrid system can differ a lot. Use the sizing card, or send a bill on WhatsApp. After a free site survey, you get a written PDF quotation for your house."],
        ["What size solar system do I need for my home?", "Start from your monthly units. As a rough rule, divide the units by about 117 to get kW, using the sizing card's assumptions. Roof area and sanctioned load can limit it. The site survey confirms the final number."],
        ["How long does residential installation take?", "Usually one day for 1 to 12 kW, two to three days for 15 to 25 kW and about a week for 30 to 100 kW. Larger systems depend on the site. The schedule goes in your written proposal. Net metering approval follows the electricity company's own timetable, which we do not control."],
        ["Will my bijli ka bill really go to zero?", "We cannot promise that. Under the 2026 prosumer rules, exports are credited at a rate lower than the retail rate. You also pay fixed charges, taxes and the units you import in the evening. A well-sized system cuts the bill sharply, but not always to zero."],
        ["What happens to my solar system during load-shedding?", "An on-grid system switches off when the grid fails, as a safety rule. A hybrid system with a battery keeps the loads on the backup circuit running."],
        ["Does SolarLink help with net metering for homes?", "Yes. We prepare the documents, file the application with your electricity company, follow the inspection and attend the meter change."],
        ["What warranty comes with the system?", "Panels have a 12-year product warranty and a 25-year performance warranty. Inverters rated IP20 or IP21 have 2 years on parts. IP65 or IP66 inverters have 5 years replacement. Lithium-ion batteries have a replacement warranty of at least 5 years, and some inverter and battery combinations up to 10 years. The installation work warranty is 60 to 180 days, depending on system size. Get each term in writing in your quote."],
        ["How many solar panels do I need?", "Divide the system size by the panel rating. A 5 kW system with 580 W panels needs 9 panels (8.6 rounded up). A 10 kW system needs 18. Each panel is about 2.6 square metres, so 10 panels need about 26 square metres of clear roof, plus space for walkways and row gaps."],
        ["What is the payback period?", "Payback is the system cost divided by the yearly bill saving. It depends on your slab, how much power you use yourself and the price you pay. A home on a high slab with daytime use pays back faster. Ask for the calculation in the proposal and check its assumptions."],
        ["Can solar panels run an AC in Pakistan?", "Yes. On-grid, the AC runs from the panels by day and from the grid otherwise. A 1.5 ton inverter AC draws roughly 1 to 1.5 kW while the compressor runs. One AC needs around 2 to 3 panels' worth of output in the sun. Running ACs at night needs a battery."],
        ["Does SolarLink provide after-sales support?", "Call or message the shop that installed your system. SolarLink offers after-installation maintenance and solar panel washing, on monthly and yearly plans. Each shop's phone and WhatsApp number is on its outlet page."],
        ["What is the best solar system for a home in Pakistan?", "There is no single best system. On-grid with net metering costs least for a home with few cuts and high daytime use. A home with hours of power cuts needs hybrid with a battery. Choose by your bill and your cuts."],
      ]),
      { type: "links", heading: "Read next", items: [
        { label: "On-grid solar systems", text: "How an on-grid system works and what it suits.", href: "/solar-systems/on-grid/" },
        { label: "Hybrid solar systems", text: "Battery backup with grid savings.", href: "/solar-systems/hybrid/" },
        { label: "Solar calculator", text: "Work out system size from units or rupees.", href: "/solar-calculator/" },
        { label: "Net metering guide", text: "The rules in plain language, with sources.", href: "/net-metering-guide/" },
      ] },
    ],
    related: [{ label: "On-grid systems", href: "/solar-systems/on-grid/" }, { label: "Hybrid systems", href: "/solar-systems/hybrid/" }, { label: "Net metering support", href: "/services/net-metering-support/" }, { label: "Get a quote", href: "/get-quote/" }],
  })),

  stamp(make({
    path: "/services/commercial-solar/", kind: "service",
    title: "Commercial Solar Installation for Businesses | SolarLink",
    description: "Commercial solar for shops, offices, clinics and warehouses in Punjab and Islamabad: designed around daytime load, installed by SolarLink.",
    h1: "Solar for business",
    lead: "Shops, offices, clinics, schools and warehouses use most of their power in the daytime, when solar makes it. SolarLink builds commercial systems from 25 kW to 100 kW.",
    image: pics.business,
    blocks: [
      { type: "prose", heading: "Why daytime load matters", paragraphs: [
        "A business open from nine to six uses power just when the roof makes the most. Power used on the spot is never exported, so no export rate applies. That is why solar often works better for shops than for homes with night-time loads.",
        "Commercial bills often have peak and off-peak rates, and a fixed charge tied to sanctioned load or maximum demand. Solar cuts the daytime units you buy. It does little to the fixed charge, so a good estimate treats the two separately.",
      ] },
      { type: "prose", heading: "What we look at first", paragraphs: [
        "We ask for several months of bills, because a shop that is busy in June and quiet in winter needs a different answer. Then we check the roof or ground, electrical panel, sanctioned load and any equipment you plan to add.",
        "Three numbers shape the design: your daytime units, your peak demand in kW, and your usable area. A system bigger than your daytime load sends extra power to the grid at the export rate.",
      ] },
      { type: "feature", heading: "Built around the hours you are open", text: "We size to your daytime load first and the roof second. Most of what the panels make is then used on site.", image: pics.business, tone: "sunken" },
      { type: "steps", heading: "How a commercial job runs", items: [
        { title: "Share your bills", text: "Six to twelve months of bills show the seasons, peak demand and your tariff category." },
        { title: "Free site survey", text: "We check the roof or ground, structure, shade, electrical panel, cable routes and crane or lift access. The survey is free." },
        { title: "Design and written PDF quotation", text: "You get the system size, layout, inverter and protection, with the load and generation assumptions written out, in a written PDF quotation." },
        { title: "Supply", text: "We order panels, inverters, structure, cables and protection for your design." },
        { title: "Installation", text: "We plan the work around your trading hours where the roof allows." },
        { title: "Net metering", text: "We file the application and follow it through inspection, the two-way (bi-directional) meter and commissioning." },
        { title: "Monitoring and handover", text: "You get a login to see generation data, and a short list of what to check each month." },
      ] },
      { type: "facts", heading: "What SolarLink offers businesses", items: [
        { label: "Commercial system sizes", value: "25 kW to 100 kW, for shops, offices and small industrial units" },
        freeSurvey,
        { label: "Quotation", value: "Written, as a PDF" },
        { label: "Payment", value: "Cash, bank transfer, cheque, online transfer or card machine" },
        { label: "Panel warranty", value: "12 years product, 25 years performance" },
        { label: "Inverter warranty", value: "IP20/21: 2 years parts. IP65/66: 5 years replacement" },
        { label: "Lithium-ion battery warranty", value: "At least 5 years, replacement. Some combinations up to 10 years" },
        { label: "Installation work warranty", value: "60 to 180 days, by system size" },
      ] },
      { type: "facts", heading: "Systems we plan for", items: [
        { label: "Shops and retail", value: "Lights, fridges, ACs and signage on a single or three-phase connection" },
        { label: "Offices and clinics", value: "Steady daytime load, often with UPS equipment already in place" },
        { label: "Schools and halls", value: "High daytime load, quiet nights and holidays; the size plan allows for the holidays" },
        { label: "Warehouses and cold rooms", value: "Large flat roofs; cold rooms may want a battery or generator plan" },
      ] },
      flow("on-grid", "How an on-grid commercial system flows"),
      { type: "prose", heading: "On-grid first, battery only if it earns its place", paragraphs: [
        "Most commercial systems are on-grid: panels, three-phase inverters, and the grid at night. If an outage costs real money (a clinic with a vaccine fridge, a shop with a cold room), add a hybrid inverter and battery on that circuit only.",
        "We keep the battery small. Putting a whole building on batteries is rarely worth the cost and space.",
      ] },
      { type: "prose", heading: "Net metering for a business", paragraphs: [
        "Businesses can apply under the NEPRA (Prosumer) Regulations, 2026 (S.R.O. 251(I)/2026, notified 9 February 2026). As reported, new connections get net billing. Imports are charged at your tariff. Exports are credited at a lower rate set by NEPRA. The 2015 rules netted units 1:1. The system cannot exceed the sanctioned load, and a distribution transformer is capped at 80 percent of its rating.",
        "These rules were amended during 2026. Check the current text at nepra.org.pk. We check your case before we file.",
      ] },
      { type: "prose", heading: "Rented premises", paragraphs: [
        "A tenant needs the owner's written permission before work starts on the roof or meter. The net metering application is in the name of the person on the bill. If the lease is short, ask whether you can remove the system and refit it elsewhere.",
      ] },
      { type: "prose", heading: "Keeping the business running during installation", paragraphs: [
        "Mounting and cabling can happen while you trade. The one short shutdown is when we connect the inverter to your distribution board. We plan it for your quietest hour. Tell us about equipment that cannot lose power, such as servers and cold storage.",
      ] },
      sizing("A rough size from your monthly bill. For a business, the survey and your tariff category will change it, so treat this as a first number."),
      faq("Questions about commercial solar", [
        ["How much can a business save with solar?", "It depends on your tariff category, how much daytime load the system covers and the system price, so we do not quote a percentage. Send your bills and we show the calculation with every assumption listed, so you can test it."],
        ["What size commercial system do I need?", "Start from your daytime units and peak demand in kW. Then check the roof or ground area and the sanctioned load. A 10 kW array needs about 55 to 70 square metres of clear roof, with spacing."],
        ["Can a business get net metering?", "Yes, if you have a grid connection. You apply under the NEPRA prosumer regulations. The size is limited by your sanctioned load, and your electricity company checks the transformer. We prepare and file the application."],
        ["How long does a commercial installation take?", "Usually one day for 1 to 12 kW, two to three days for 15 to 25 kW and about a week for 30 to 100 kW. Larger systems depend on the site. Structure and permits can change this, so the schedule goes in the written proposal."],
        ["What warranty comes with a commercial system?", "Panels have a 12-year product warranty and a 25-year performance warranty. Inverters rated IP20 or IP21 have 2 years on parts. IP65 or IP66 inverters have 5 years replacement. Lithium-ion batteries have a replacement warranty of at least 5 years, and some inverter and battery combinations up to 10 years. The installation work warranty is 60 to 180 days, depending on system size."],
        ["Is solar suitable for rented premises?", "Yes, if the owner agrees in writing and the lease is long enough. Ask about removing and refitting the system."],
        ["What happens to operations during installation?", "Most of the work is on the roof. We plan the short shutdown to connect the inverter for your quietest hour."],
        ["Is solar viable with so much load-shedding?", "On-grid solar saves units but switches off in an outage. If outages cost you money, add a battery or hybrid inverter on the critical circuit only."],
        ["Does net metering apply to commercial systems?", "Yes, with the same limits: the sanctioned load cap, the transformer limit and the electricity company's inspection."],
      ]),
      { type: "links", heading: "Related", items: [
        { label: "Industrial solar", text: "Larger plants for factories and big sites.", href: "/services/industrial-solar/" },
        { label: "On-grid systems", text: "How the grid-tied design works.", href: "/solar-systems/on-grid/" },
        { label: "Net metering support", text: "How we file and follow the application.", href: "/services/net-metering-support/" },
        { label: "Load calculator", text: "Add up your appliances and see the size they need.", href: "/tools/load-calculator/" },
      ] },
    ],
    related: [{ label: "Industrial solar", href: "/services/industrial-solar/" }, { label: "On-grid systems", href: "/solar-systems/on-grid/" }, { label: "Net metering support", href: "/services/net-metering-support/" }, { label: "Get a quote", href: "/get-quote/" }],
  })),

  stamp(make({
    path: "/services/industrial-solar/", kind: "service",
    title: "Industrial & Large-Scale Solar Solutions | SolarLink",
    description: "Industrial solar plants for factories and large sites: designed to your load profile, roof or land and connection, then supplied and installed.",
    h1: "Solar for industry",
    lead: "Factories and large sites need a plant designed for their load, their roof or land and their connection, not a ready package. SolarLink builds industrial plants from 100 kW to 1 MW.",
    image: pics.business,
    blocks: [
      { type: "prose", heading: "Start with the load profile", paragraphs: [
        "We size an industrial plant from what your site uses hour by hour: which machines run, when shifts change, and your peak demand in kW. Daytime shifts suit solar well. A plant that runs day and night gets less from panels, but solar still removes the costly daytime units.",
        "We ask for twelve months of bills, the tariff and sanctioned load, and a meter load log if you have one.",
      ] },
      { type: "feature", heading: "Planned to the load, then to the roof", text: "Every site differs, so we start with a talk and a survey, not a package. Roof strength, land and the transformer decide how big the plant can be.", image: pics.business, tone: "night" },
      { type: "facts", heading: "What SolarLink offers industry", items: [
        { label: "Industrial plant sizes", value: "100 kW to 1 MW, for factories" },
        { label: "Experience", value: "In the solar business since 2018, with about 110 MW installed in total" },
        freeSurvey,
        { label: "Quotation", value: "Written, as a PDF" },
        { label: "Inverter warranty", value: "IP20/21: 2 years parts. IP65/66: 5 years replacement" },
        { label: "Lithium-ion battery warranty", value: "At least 5 years, replacement. Some combinations up to 10 years" },
        { label: "Installation work warranty", value: "60 to 180 days, by system size" },
      ] },
      { type: "facts", heading: "What we need from you", items: [
        { label: "Bills", value: "Twelve months of electricity bills, and a load log if you have one" },
        { label: "Site", value: "Roof or land available, with photos, drawings and roof material" },
        { label: "Connection", value: "Tariff category, sanctioned load, supply voltage and transformer details" },
        { label: "Goal", value: "What you want solar to cover: units, peak demand, or a part of a shift" },
        { label: "Constraints", value: "Production schedule, shutdown windows and safety rules on site" },
      ] },
      { type: "steps", heading: "How an industrial project runs", items: [
        { title: "Brief and data", text: "We collect bills, connection details and photos, and agree what the plant must do." },
        { title: "Free site survey", text: "The survey is free. We check roof structure and condition, land, shade, cable routes, the main panel and the transformer." },
        { title: "Design", text: "We plan the array layout, strings, inverters, protection, cables, earthing, lightning protection and metering." },
        { title: "Approvals", text: "We apply to your electricity company. Larger sizes also need technical studies." },
        { title: "Supply and build", text: "We order equipment to the design and build in phases that fit your shutdown windows." },
        { title: "Testing and commissioning", text: "We test insulation, earthing and protection, set the inverters, then connect the meter and the grid." },
        { title: "Monitoring", text: "Generation data goes to a dashboard, so you can compare each inverter with what it should make." },
      ] },
      { type: "prose", heading: "Roofs and land", paragraphs: [
        "Metal-sheet roofs are light, so the fixing method matters. We check purlins, sheet condition and leaks first. Concrete roofs use a ballasted or bolted structure. Ground plants need a soil check, drainage, fencing and more cable.",
        "A kilowatt of panels covers 5 to 6 square metres. With row gaps and walkways, a flat roof needs 7 to 10 square metres per kW. A 100 kW array can need most of a 1,000 square metre roof. We measure rather than guess.",
      ] },
      { type: "prose", heading: "Three-phase inverters and protection", paragraphs: [
        "Industrial plants use three-phase string inverters or a few central inverters. They also need DC isolators, surge protection on the DC and AC sides, residual-current and over-current protection, and a proper earth grid. Poor earthing is the commonest cause of nuisance trips and damaged inverters. We test it and hand you the reading.",
        "On a large plant, an export-limiting or zero-export controller can keep output below the allowed export. This is a design choice made with your electricity company.",
      ] },
      { type: "prose", heading: "Grid rules for large plants", paragraphs: [
        "As reported, the NEPRA (Prosumer) Regulations, 2026 (S.R.O. 251(I)/2026) cover distributed generation up to 1 MW. Capacity is limited to the sanctioned load, a distribution transformer is capped at 80 percent of its rating, and larger systems need a load-flow study. Amendments in April and August 2026 changed the approval route for some sizes. We check nepra.org.pk and your electricity company before design.",
        "If your site cannot export, or exports earn little under net billing, a plant sized to the daytime load with no export is a sound design.",
      ] },
      { type: "prose", heading: "Batteries and generators", paragraphs: [
        "Most industrial plants run without batteries. A generator or the grid supplies the night. A battery is worth modelling only when an outage costs far more than the battery, or when peak-hour tariffs make shifting energy pay. We run the numbers first, and we say so when the answer is no.",
      ] },
      { type: "faq", heading: "Questions about industrial solar", items: [
        { id: "q1", question: "How big can an industrial solar plant be?", answer: "Under the 2026 prosumer rules, a distributed system is capped at 1 MW. The sanctioned load, transformer and roof or land also limit the size. Larger plants follow a different route, not covered on this page." },
        { id: "q2", question: "Will solar cover my whole factory?", answer: "Rarely. It cuts daytime units. Night shifts, and fixed and demand charges, stay with the grid unless you add storage. Storage at factory scale is expensive." },
        { id: "q3", question: "How is the price decided?", answer: "It depends on the size, equipment, roof or land work and grid connection. After the free survey, you get a written PDF quotation with an equipment list, so you can compare it with other offers." },
        { id: "q4", question: "Do you handle the approvals?", answer: "Yes. We prepare and file the electricity company application and follow it through inspection and the meter change." },
        { id: "q5", question: "How long does a plant take to build?", answer: "A 100 kW system usually takes about a week. Larger plants depend on the site. The schedule is part of the written proposal after the survey." },
        { id: "q6", question: "Can the roof take the weight?", answer: "Often yes, but it must be checked: sheet condition, purlin size and spacing, and the fixing method. A structural check is part of the survey." },
        { id: "q7", question: "What happens if the grid goes down?", answer: "A grid-tied inverter shuts off in an outage, by design. Keep your generator as it is, or ask us to design a plant with islanding controls and storage." },
      ] },
      { type: "links", heading: "Related", items: [
        { label: "Commercial solar", text: "Smaller business sites, shops and offices.", href: "/services/commercial-solar/" },
        { label: "Net metering support", text: "The application, inspection and meter change.", href: "/services/net-metering-support/" },
        { label: "On-grid systems", text: "How a grid-tied plant works.", href: "/solar-systems/on-grid/" },
        { label: "Get a quote", text: "Send your bills on WhatsApp.", href: "/get-quote/" },
      ] },
    ],
    related: [{ label: "Commercial solar", href: "/services/commercial-solar/" }, { label: "Net metering support", href: "/services/net-metering-support/" }, { label: "On-grid systems", href: "/solar-systems/on-grid/" }],
  })),

  stamp(make({
    path: "/services/agricultural-solar/", kind: "service",
    title: "Agricultural Solar & Tubewell Solutions in Punjab | SolarLink",
    description: "Solar tube wells and farm power in Punjab: the pump runs from the sun, sized to the pump, the water depth and the field. Supplied and installed.",
    h1: "Solar for farms and tubewells",
    lead: "A solar tubewell runs its pump from the sun, so water costs no electricity or diesel while the sun is up. SolarLink builds solar tubewells from 3.5 HP to 45 HP.",
    image: pics.farms,
    blocks: [
      { type: "prose", heading: "The farm problem solar solves", paragraphs: [
        "A tubewell runs on grid power, with bills and outages, or on diesel, with fuel costs and fuel trips. A solar pump runs when the sun is up, which is when crops need water most. Sunlight is free.",
        "Punjab has the sun for it. Global Solar Atlas puts a well-placed fixed array in Sargodha at about 1,513 kWh per kW a year. Spring and early summer are strongest, which fits the wheat and cotton irrigation season.",
      ] },
      { type: "feature", heading: "Water from the sun", text: "Panels feed a pump inverter that drives the pump directly. It runs when the sun is out, and the water goes to the field or a tank.", image: pics.farms, tone: "night" },
      { type: "prose", heading: "How a solar tubewell works", paragraphs: [
        "Panels send direct current to a variable-frequency drive (VFD), also called a pump inverter. The VFD changes it into the three-phase AC your pump motor needs and sets the pump speed to the sunlight. The pump starts slowly in the morning, runs full at noon and slows in the evening.",
        "A good drive also protects the motor from dry running, overload and over-voltage. It is the heart of the system, so the quote should name it.",
      ] },
      flow("off-grid", "How power flows on a stand-alone farm system"),
      { type: "prose", heading: "What decides the size", paragraphs: [
        "Three numbers size the array: the pump rating (in horsepower or kW), the total head, and the daily water you need. Total head is how far down the water is, plus the lift to where you use it, plus pipe friction.",
        "The array should be rated a little above the pump, because panels rarely give their full rating. The final figure comes from the pump curve, so we ask for the pump details first.",
      ] },
      { type: "facts", heading: "What SolarLink offers farms", items: [
        { label: "Solar tubewell sizes", value: "3.5 HP to 45 HP" },
        freeSurvey,
        { label: "Quotation", value: "Written, as a PDF" },
        { label: "Products", value: "Solar panels, PV inverters, mounting structures, DC wires, AC and DC breakers, lightning arresters, earthing wire and earthing chemical" },
        { label: "Panel warranty", value: "12 years product, 25 years performance" },
      ] },
      { type: "facts", heading: "What we need from you", items: [
        { label: "Pump", value: "Horsepower or kW, make and model if known, and whether it is a submersible or a surface pump" },
        { label: "Water depth", value: "Depth to the water in the bore, and the pipe length and lift to the field or tank" },
        { label: "Water need", value: "Area irrigated, the crop, and the hours you now run the pump" },
        { label: "Power today", value: "Grid or diesel, and whether you want to keep it as a backup" },
        { label: "Location", value: "Village or area, with photos of the bore and the land available for panels" },
      ] },
      { type: "steps", heading: "How a farm job runs", items: [
        { title: "Send the pump details", text: "A photo of the pump nameplate and the bore depth is enough for a first answer." },
        { title: "Free site survey", text: "The survey is free. We measure the water level, check the pump and pipes, and pick a shade-free spot for the panels." },
        { title: "Design", text: "We plan the array size, VFD, structure and cable runs, and the daily water we expect in each season." },
        { title: "Installation", text: "We build the ground structure on concrete or driven piles, then fit panels, drive, cables and protection." },
        { title: "Commissioning", text: "We run the pump, set the drive and check flow and pressure at the field." },
        { title: "Handover", text: "We show you how to read the drive, what to clean and what each alarm means." },
      ] },
      { type: "prose", heading: "Ground mounting and theft", paragraphs: [
        "Farm arrays are usually on the ground, so they need a solid footing and a clear horizon. Anti-theft fasteners, a fence, or a spot in sight of the house all help. Keep panels away from tree shade and from tractor and grain truck paths.",
      ] },
      { type: "prose", heading: "Cloudy days and the night", paragraphs: [
        "A solar pump makes less on a cloudy day and nothing at night. Pump into a tank, pond or channel while the sun is up, and use the water later. Storing water is cheaper than storing electricity, so a battery is rarely worth it. We can also quote a mixed system with a grid or diesel backup.",
      ] },
      { type: "prose", heading: "Net metering for a farm", paragraphs: [
        "A farm with a grid connection can apply for net metering under the NEPRA prosumer regulations, with the size limited by the sanctioned load. A stand-alone solar pump has no grid connection and needs no application. On an agricultural tariff, check how it affects the numbers, because the rate and the export credit are set by category.",
      ] },
      faq("Questions about solar tubewells", [
        ["How does a solar tubewell work?", "Panels feed a drive that runs the pump motor directly. The pump speeds up as the sun climbs and slows as it sets. Water goes to the field, a tank or a channel."],
        ["What does a solar tubewell system cost?", "It depends on the pump rating, water depth and array size. After a free survey of the pump and bore, we give a written PDF quotation that lists the VFD and structure."],
        ["Do you serve rural areas?", "We work from Lahore, Islamabad and Sargodha, and farms around them are in reach. Tell us the village and we will say whether a site visit is practical."],
        ["Does it work at night or on cloudy days?", "No pumping at night. On a cloudy day it pumps slower. Use a tank or channel to carry the water over, or keep the grid or diesel as backup."],
        ["What is a VFD solar pump system?", "It is a pump run through a variable-frequency drive. The drive turns panel power into the three-phase supply the motor needs and matches pump speed to the sunlight."],
        ["Can I get net metering for a farm?", "If the farm has a grid connection, yes, within the sanctioned load and the electricity company's checks. A stand-alone pump has no grid connection and needs none."],
        ["Can panels run a tubewell for 24 hours?", "Not without storage, and storage is costly. Plan for the sunny hours and store water, not electricity."],
        ["What size system does a tubewell need?", "We build solar tubewells from 3.5 HP to 45 HP. The array follows the pump power, depth and daily water. A rough guide is an array rated a little above the pump. We check it against the pump curve."],
        ["Can I reuse my existing pump?", "Often yes, if it is a three-phase AC pump in good condition. A single-phase or damaged pump may be better replaced. We check on the visit."],
      ]),
      { type: "links", heading: "Related", items: [
        { label: "Off-grid systems", text: "Systems with no grid connection.", href: "/solar-systems/off-grid/" },
        { label: "Solar calculator", text: "A first size estimate from your bill.", href: "/solar-calculator/" },
        { label: "Sargodha outlet", text: "Our branch for farms around Sargodha.", href: "/outlets/sargodha/" },
        { label: "Projects", text: "Installations we have done.", href: "/projects/" },
      ] },
    ],
    related: [{ label: "Off-grid systems", href: "/solar-systems/off-grid/" }, { label: "Sargodha outlet", href: "/outlets/sargodha/" }, { label: "Projects", href: "/projects/" }],
  })),

  stamp(make({
    path: "/services/net-metering-support/", kind: "service",
    title: "Net Metering Pakistan - Apply | SolarLink",
    description: "SolarLink prepares and files your net metering application and follows it through inspection, the new meter and commissioning.",
    h1: "Net metering support",
    lead: "Net metering connects your solar system to the grid and credits the power you export. We prepare the application and follow it to the new meter.",
    image: pics.netmetering,
    blocks: [
      { type: "prose", heading: "What net metering is, in 2026", paragraphs: [
        "A solar system rarely matches your use second by second. At noon it may make more than your house uses, and at night nothing. The extra goes to the grid through a two-way (bi-directional) meter, which counts what you export and what you import.",
        "The rules changed this year. Under the 2015 regulations, exported and imported units were netted one for one. As reported, the NEPRA (Prosumer) Regulations, 2026 (S.R.O. 251(I)/2026, notified 9 February 2026) changed this for new connections to net billing. Imports are billed at your tariff. Exports are credited at a lower rate set by NEPRA, and extra credit carries forward. Read the current text at nepra.org.pk.",
      ] },
      { type: "feature", heading: "We handle the application", text: "One team handles the documents, filing, inspection and meter change, so nothing waits on a form you did not know about.", image: pics.netmetering, tone: "sunken" },
      { type: "steps", heading: "What we do for you", items: [
        { title: "Check eligibility", text: "We confirm your connection type, sanctioned load and the system size allowed. If you need a load increase, we tell you." },
        { title: "Prepare the application", text: "We assemble the form, single-line diagram, equipment datasheets, your ID, a recent bill and the indemnity papers for your electricity company." },
        { title: "File it", text: "We submit it to the sub-division office or the online portal and follow it for you." },
        { title: "Technical review", text: "The electricity company checks the design and the transformer capacity on your feeder. We answer its questions." },
        { title: "Demand notice", text: "The company sends a notice for the meter and testing fees. You pay it. We remind you of the deadline." },
        { title: "Inspection", text: "Its engineers inspect anti-islanding, earthing and isolators. We attend and fix any remarks." },
        { title: "Agreement and meter", text: "You sign the agreement, the two-way meter is fitted and the connection goes live." },
      ] },
      { type: "prose", heading: "Who can apply and how big the system can be", paragraphs: [
        "Home, business, industrial and farm consumers with a grid connection can apply. As reported, the system cannot exceed the sanctioned load. A distribution transformer is capped at 80 percent of its rating, and the maximum is 1 MW. The August 2026 amendment (S.R.O. 1330(I)/2026) is reported to exempt systems up to 25 kW from direct NEPRA concurrence, leaving only the electricity company's approval.",
        "So the application starts with your meter, not your roof. A home with a small sanctioned load may need an increase first. We tell you before you buy equipment.",
      ] },
      { type: "facts", heading: "Documents you will need", items: [
        { label: "Identity", value: "Copy of the CNIC of the consumer named on the bill" },
        { label: "Bill", value: "A recent electricity bill with the reference number, paid" },
        { label: "Property", value: "Ownership or tenancy papers; owner's consent if you rent" },
        { label: "Design", value: "Single-line diagram and datasheets of the panels and inverter" },
        { label: "Undertaking", value: "Indemnity and agreement forms on the company's format" },
      ] },
      { type: "prose", heading: "The bi-directional meter", paragraphs: [
        "A standard meter counts only what you use. A bi-directional meter counts units imported and exported in separate registers. The electricity company supplies and fits it after inspection. It sets and may change the meter and testing fees, so we print no figure.",
        "Until the new meter is fitted and the agreement is signed, keep the system off the grid. Exporting to an old meter breaks the rules and can bring a penalty or disconnection.",
      ] },
      { type: "prose", heading: "Which distribution company", paragraphs: [
        "Your address sets the company, and it is printed on your bill. LESCO covers most of Lahore, IESCO is around Islamabad, and FESCO covers Sargodha and its division. Each has its own sub-division offices, forms and queue. The steps are the same in outline. We file with yours.",
      ] },
      { type: "prose", heading: "Doing it yourself", paragraphs: [
        "You can apply yourself. The forms are public. Paperwork is where files most often go wrong: the diagram does not match the equipment, a datasheet is missing, or a name differs from the bill. A second inspector visit costs weeks. If another installer fitted your hardware, we can still prepare the file. Tell us what was installed and we will check it against the design.",
      ] },
      faq("Questions about net metering", [
        ["What is net metering in Pakistan?", "It lets a grid-connected solar owner export extra power and get credit for it. Since the 2026 prosumer rules, the credit is a separate line at an export rate, not a one-for-one unit swap."],
        ["Who is eligible?", "Consumers with a grid connection, within the sanctioned load, transformer capacity and the electricity company's approval. Check nepra.org.pk for the current size limits."],
        ["How long does approval take?", "It follows the electricity company's own timetable, which differs by office and season. We cannot promise a date, but we chase it and tell you where your file is."],
        ["What documents are needed?", "Your CNIC, a recent bill, property papers, the single-line diagram, equipment datasheets and the signed forms. We list your exact set at the start."],
        ["Can I apply myself or do I need SolarLink?", "You can apply yourself. We offer it as a service because rejected files cost time, and we know what each office asks."],
        ["Does it work with LESCO, IESCO, MEPCO and FESCO?", "Yes. The steps are the same in outline. We file with the company named on your bill."],
        ["What is a bi-directional meter and why do I need one?", "It measures imports and exports separately. Billing needs both figures, so the old single-register meter must be replaced."],
        ["Is my existing 1:1 agreement safe?", "As reported, agreements signed before 9 February 2026 keep their terms for the rest of the agreement. A big change, such as adding inverter capacity, may end that. Read your agreement and check before you expand."],
      ]),
      { type: "links", heading: "Go deeper", items: [
        { label: "Net metering guide", text: "The rules in plain language, with the regulation cited.", href: "/net-metering-guide/" },
        { label: "Net billing calculator", text: "See what import and export mean for a bill.", href: "/tools/net-billing-calculator/" },
        { label: "Home solar", text: "How a home system is sized and installed.", href: "/services/residential-solar/" },
        { label: "Net metering FAQs", text: "More short answers.", href: "/faqs/" },
      ] },
    ],
    related: [{ label: "Net metering guide", href: "/net-metering-guide/" }, { label: "Home solar", href: "/services/residential-solar/" }, { label: "Commercial solar", href: "/services/commercial-solar/" }, { label: "Get a quote", href: "/get-quote/" }],
  })),
];
