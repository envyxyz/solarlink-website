/*
  Product guides: panels, inverters, batteries, accessories. Written 23 Nov 2026. These explain types and how to choose.
  No prices and no stock. Brands sold, distributor status, warranty lengths and the product list come from the client fact
  sheet (30 Nov 2026). Other technical statements are general solar background.
*/
import { faq, make, pics } from "./shared";
import type { PageDoc } from "../types";

const LASTMOD = "2026-11-23";
const done = (d: PageDoc): PageDoc => ({ ...d, lastmod: d.path === "/products/batteries/" ? "2026-12-03" : LASTMOD });

const stock = "We list no stock or prices here. Browse the online store, visit your nearest shop or send us a message.";

const panels = done(make({
  path: "/products/solar-panels/", kind: "product",
  title: "Solar Panels in Pakistan | SolarLink",
  description: "How to choose solar panels in Pakistan: types, watts, efficiency, size and what to check on the datasheet before you compare quotes.",
  h1: "Solar panels",
  lead: "Panels turn sunlight into electricity. Their watts, and how many fit on your roof, decide the size of your system.",
  image: pics.panel,
  blocks: [
    { type: "prose", heading: "What a panel does", paragraphs: [
      "A panel is a sheet of solar cells under glass, held in an aluminium frame. Sunlight makes the cells produce direct current. A roof panel is 2.2 to 2.3 metres tall, just over a metre wide and weighs about 25 to 30 kg. It is rated between about 450 and 700 W. Large systems often use 550 to 600 W panels.",
      "The rating is measured at 1,000 watts of sun per square metre and a cell temperature of 25 degrees Celsius. A Lahore roof in June is much hotter, so a panel rarely gives its full rating.",
    ] },
    { type: "facts", heading: "What to look at", items: [
      { label: "Power", value: "Watts per panel. More watts per panel means fewer panels for the same system size" },
      { label: "Efficiency", value: "How much sunlight becomes power. Higher means more watts from the same roof" },
      { label: "Temperature coefficient", value: "Power lost for each degree above 25 C. A smaller loss is better in Punjab's heat" },
      { label: "Build", value: "Cell type, frame, glass, junction box and bypass diodes" },
      { label: "Size and weight", value: "Length, width and kilograms. These decide the structure and how many fit" },
      { label: "Fit", value: "Roof space, direction and shade" },
    ] },
    { type: "shop", heading: "Panels online", category: "panels" },
    { type: "brands", heading: "Brands" },
    { type: "prose", heading: "Panel brands we sell", paragraphs: [
      "SolarLink sells panels from Canadian, Jinko, JA, LONGi, Risen, Trina, Jolywood, Aiko and Astronergy. Tell us your roof and budget and we will suggest one that fits.",
      "Panel warranty has two parts: a product warranty of 12 years and a performance warranty of 25 years. The product warranty covers faults in the panel. The performance warranty covers how much power it must still make as it ages. Both come from the maker, so read the datasheet for your model.",
    ] },
    { type: "prose", heading: "Panel types in plain words", paragraphs: [
      "Almost all roof panels now are crystalline silicon. Monocrystalline panels are the standard: more efficient, with an even dark colour. Polycrystalline panels look blue and speckled. They are older, less efficient and now rare. Half-cut cells, PERC and TOPCon are newer designs that lose less power to heat and shade.",
      "Bifacial panels have a clear back and also collect reflected light. They add output over a bright ground or white roof, and less over a dark roof. They cost more, so ask if your roof makes it worth it.",
    ] },
    { type: "prose", heading: "How many you need", paragraphs: [
      "Divide the system size by the panel rating. A 5 kW system with 580 W panels uses 9 panels (8.6 rounded up). A 10 kW system uses 18, and 20 kW uses 35. Each 580 W panel covers about 2.6 square metres, so 10 kW is about 47 square metres, before walkways.",
      "The system size pages show 3, 5, 10, 15 and 20 kW. The sizing card turns a monthly bill into a first number.",
    ] },
    { type: "prose", heading: "How to compare two quotes", paragraphs: [
      "Check that both quote the same watts. Ask for the model number and read its datasheet. Ask who honours the warranty in Pakistan. A lower price per watt is no saving if the panels are bigger, hotter or harder to service.",
      stock,
    ] },
    faq("Questions about solar panels", [
      ["Which panel should I choose?", "It depends on your roof space and budget. Tell us about your roof and we will suggest panels that fit. Choose a monocrystalline panel of 550 W or more, with a low temperature coefficient and a datasheet you can read."],
      ["Is a higher wattage panel always better?", "Not always. You need fewer panels, but each one is bigger and heavier. Compare watts per square metre and price per watt, and check that your structure and inverter suit it."],
      ["What is the difference between mono and poly panels?", "Monocrystalline panels are more efficient and are the standard today. Polycrystalline panels are older and less efficient, and mostly seen in old stock."],
      ["How long do solar panels last?", "A good panel keeps working for decades, losing a small part of its output each year. The exact rate is on the maker's datasheet and warranty. Please read them."],
      ["Do panels work on cloudy days?", "Yes, but they make less. Heavy cloud and monsoon days can cut output sharply."],
      ["How often should I clean them?", "Dust is the main loss in Punjab. Rinse them with clean water early in the morning or after sunset, and more often after a dust storm."],
    ]),
    { type: "links", heading: "Read next", items: [
      { label: "5 kW system", text: "What nine panels of 580 W make, and who it suits.", href: "/solar-systems/5kw/" },
      { label: "10 kW system", text: "Eighteen panels, three-phase, and the roof it needs.", href: "/solar-systems/10kw/" },
      { label: "Solar calculator", text: "Turn your bill into a system size.", href: "/solar-calculator/" },
    ] },
  ],
  related: [{ label: "All products", href: "/products/" }, { label: "Solar systems", href: "/solar-systems/" }, { label: "Inverters", href: "/products/inverters/" }, { label: "Our shops", href: "/outlets/" }, { label: "Get a quote", href: "/get-quote/" }],
}));

const inverters = done(make({
  path: "/products/inverters/", kind: "product",
  title: "Solar Inverters in Pakistan | SolarLink",
  description: "Solar inverters explained for Pakistan: on-grid, hybrid and off-grid types, power rating, phase, MPPT and what to check before you buy.",
  h1: "Solar inverters",
  lead: "The inverter changes the panels' direct current into the alternating current your home uses. It also looks after the grid connection.",
  image: pics.inverter,
  blocks: [
    { type: "prose", heading: "What an inverter does", paragraphs: [
      "Panels make direct current, but your fridge and fans use alternating current. The inverter converts one to the other, in step with the grid. It finds the voltage where the panels give the most power (called MPPT), shuts down safely if the grid fails, and shows what the system is doing.",
      "It is the part most likely to need repair. Panels have no moving parts and often outlast it. So check the inverter's make, service and warranty in a quote.",
    ] },
    { type: "facts", heading: "What to look at", items: [
      { label: "Type", value: "On-grid, hybrid or off-grid. It depends on whether you want a battery and whether you have grid power" },
      { label: "Power", value: "Rating in kW, and the most solar power it accepts" },
      { label: "Phase", value: "Single or three phase, to match your supply" },
      { label: "MPPT inputs", value: "How many separate groups of panels it can track. Useful when the roof faces more than one way" },
      { label: "Voltage window", value: "The range of panel voltage it can use, in cold and in heat" },
      { label: "Monitoring", value: "App or portal, and how it connects: wifi, a data stick or a cable" },
    ] },
    { type: "shop", heading: "Inverters online", category: "inverters" },
    { type: "brands", heading: "Brands" },
    { type: "prose", heading: "Inverter brands we sell", paragraphs: [
      "SolarLink sells inverters from Huawei, Sungrow, GoodWe, Growatt, Solis, Solax, Inverex, Solarmax, Maxpower, Infinix, Fronus, Crown and Coretech, in on-grid, hybrid and PV types. We are an authorised distributor for Fronus, Solarmax, Infinix and Maxpower, and Growatt named SolarLink a Platinum Partner in 2026.",
      "Inverter warranty depends on the protection rating. Inverters rated IP20 or IP21 are for indoor mounting and carry 2 years on parts. Inverters rated IP65 or IP66 are sealed against dust and water and carry 5 years with replacement. Ask which rating your quoted model has.",
    ] },
    { type: "prose", heading: "The three types", paragraphs: [
      "An on-grid inverter works only with the grid. It has no battery and shuts off when the grid fails. It is the cheapest and simplest, and it goes with net metering for most homes and businesses.",
      "A hybrid inverter also manages a battery and can run a backup circuit when the grid fails. It costs more. An off-grid inverter has no grid connection and works with a battery bank.",
    ] },
    { type: "prose", heading: "Sizing the inverter", paragraphs: [
      "The inverter's AC rating is usually close to the panel total. Many designers fit a little more panel power than inverter power, a ratio of 1.1 to 1.3. Panels seldom reach their rating, so the extra helps in the morning and evening.",
      "The installer should also check that the panels' voltage on a cold morning stays under the inverter's limit, and show you the check.",
    ] },
    { type: "prose", heading: "Single or three phase", paragraphs: [
      "A single-phase inverter suits a single-phase supply and small systems. Larger systems and three-phase connections use three-phase inverters. A large single-phase inverter on a three-phase supply can unbalance it and break the electricity company's limits. So we ask about your connection first.",
    ] },
    { type: "prose", heading: "Service and support", paragraphs: [
      "Ask who repairs it in Pakistan, how long a replacement takes and whether the shop keeps spares. Keep the invoice, the serial number and the commissioning report.",
      stock,
    ] },
    faq("Questions about solar inverters", [
      ["Which inverter type do I need?", "On-grid if you only want to cut your bill. Hybrid if you want battery backup. The size follows your system."],
      ["Why does my on-grid inverter stop in a power cut?", "It is built to. An inverter that keeps feeding a dead line is dangerous for line staff, so it shuts off when the grid goes."],
      ["What does MPPT mean?", "Maximum power point tracking. The inverter adjusts to pull the most power from the panels as the sun and heat change. More MPPT inputs help when the roof faces more than one way."],
      ["Can I choose an inverter smaller than the panels?", "Yes, within the maker's limits. A panel to inverter ratio up to about 1.3 is common, and the lost peak is small."],
      ["How long does an inverter last?", "Usually less than the panels. The maker's datasheet and warranty give the figures. Heat and dust shorten its life, so give it a shaded, airy spot."],
      ["Can I monitor it from my phone?", "Most inverters have an app or a portal. Ask what it needs: wifi, a data stick or a cable."],
    ]),
    { type: "links", heading: "Read next", items: [
      { label: "On-grid systems", text: "How a grid-tied system works.", href: "/solar-systems/on-grid/" },
      { label: "Hybrid systems", text: "Battery backup and the backup circuit.", href: "/solar-systems/hybrid/" },
      { label: "Batteries", text: "What goes with a hybrid inverter.", href: "/products/batteries/" },
    ] },
  ],
  related: [{ label: "All products", href: "/products/" }, { label: "Solar systems", href: "/solar-systems/" }, { label: "Solar panels", href: "/products/solar-panels/" }, { label: "Our shops", href: "/outlets/" }, { label: "Get a quote", href: "/get-quote/" }],
}));

const batteries = done(make({
  path: "/products/batteries/", kind: "product",
  title: "Solar Batteries & Storage Solutions Pakistan | SolarLink",
  description: "Solar batteries explained: lithium and lead-acid, capacity in kWh, depth of discharge, voltage and how to size a battery for your backup loads.",
  h1: "Solar batteries",
  lead: "A battery stores solar power for the evening and for power cuts. Only hybrid and off-grid systems use one.",
  image: pics.battery,
  blocks: [
    { type: "prose", heading: "What a battery is for", paragraphs: [
      "A battery does two jobs. It keeps lights, fans, a fridge and a router on when the grid fails. It also saves afternoon solar power for the evening. An on-grid system with net metering does the second job through the grid, so many systems skip the battery.",
      "A battery wears out first and costs the most for each kWh it stores. So size it for the loads you must keep on, not for everything.",
    ] },
    { type: "facts", heading: "What to look at", items: [
      { label: "Capacity", value: "Stored energy in kWh, and the part you can actually use after the depth-of-discharge limit" },
      { label: "Chemistry", value: "Lithium iron phosphate or lead-acid, including tubular and gel types" },
      { label: "Voltage", value: "Must match the inverter's battery input: commonly 24 V or 48 V" },
      { label: "Power output", value: "The most kW it can deliver at once. This sets what it can start" },
      { label: "Cycle life", value: "How many charge cycles it lasts, at a stated depth of discharge" },
      { label: "Protection", value: "Battery management system, breakers and temperature limits" },
    ] },
    { type: "shop", heading: "Batteries online", category: "batteries" },
    { type: "brands", heading: "Brands" },
    { type: "prose", heading: "Batteries we sell", paragraphs: [
      "SolarLink sells lithium-ion batteries and UPS units. We are an authorised distributor for Jolta, GWM, Maxify and WSE (Renesola) batteries. Lithium-ion batteries have a replacement warranty of at least 5 years, and some inverter and battery combinations up to 10 years. Tell us what you want to back up and we will suggest a battery and inverter that work together.",
    ] },
    { type: "prose", heading: "Lithium and lead-acid", paragraphs: [
      "Lithium iron phosphate (LiFePO4) is the usual choice for new systems. You can use most of its charge every day, and it is light and needs almost no care. A built-in battery management system watches voltage, current and temperature.",
      "Lead-acid batteries cost less up front. Solar systems use deep-cycle types: tubular, gel or AGM. They are heavy, last longer if you use only about half their rating, and flooded types need distilled water. The price gap shrinks once you count usable capacity.",
    ] },
    { type: "prose", heading: "Sizing a battery", paragraphs: [
      "List each backup load, its watts and the hours you want it on. Multiply and add to get kWh. Then divide by the usable part of the battery (0.9 for lithium run to 90 percent, 0.5 for lead-acid kept to half). Lights, fans, a fridge and a router at 600 W for four hours is 2.4 kWh. One inverter AC at 1.2 kW for two hours adds 2.4 kWh, so 4.8 kWh in all.",
      "Also check the output. The battery and inverter must supply your biggest load plus its start-up surge. The battery backup calculator does the sum for your list.",
    ] },
    { type: "prose", heading: "Where to put it", paragraphs: [
      "Keep a battery in a cool, shaded, airy place on a level base, away from sun, water and children. Heat shortens battery life more than anything else in a Punjab summer. Keep cables short, correctly sized and fused.",
      stock,
    ] },
    faq("Questions about solar batteries", [
      ["How big a battery do I need?", "It depends on the loads you want covered and for how long. We size it with you, and the battery backup calculator gives a first answer."],
      ["Lithium or lead-acid?", "Lithium costs more up front, lasts longer and needs less care. Lead-acid costs less per kWh up front, but you use less of it and it needs more upkeep. Compare usable kWh and cycle life, not the label."],
      ["Do I need a battery with net metering?", "No. With net metering the grid works as your storage. A battery is for backup, or to use more of your own solar in the evening."],
      ["How long does a battery last?", "It depends on the type, how deeply you use it and how hot it runs. The datasheet gives the number of cycles."],
      ["Can I run an AC from a battery?", "Yes, with a big enough battery and inverter, but an AC uses a lot. Most homes back up fans, lights and a fridge and leave the AC on the grid."],
      ["Can I add a battery to an existing on-grid system?", "Only with a hybrid inverter or a battery-ready one, so you often need a new inverter. Ask before you buy."],
    ]),
    { type: "links", heading: "Read next", items: [
      { label: "Battery backup calculator", text: "Size a battery from your appliance list.", href: "/tools/battery-backup-calculator/" },
      { label: "Hybrid systems", text: "How a battery fits into a hybrid system.", href: "/solar-systems/hybrid/" },
      { label: "Off-grid systems", text: "Systems that run on batteries alone.", href: "/solar-systems/off-grid/" },
    ] },
  ],
  related: [{ label: "All products", href: "/products/" }, { label: "Solar systems", href: "/solar-systems/" }, { label: "Inverters", href: "/products/inverters/" }, { label: "Our shops", href: "/outlets/" }, { label: "Get a quote", href: "/get-quote/" }],
}));

const accessories = done(make({
  path: "/products/accessories/", kind: "product",
  title: "Solar Accessories & Mounting Structures | SolarLink",
  description: "Solar mounting structure, cables, breakers, surge protection and earthing explained: what each part does and what to check in a quote.",
  h1: "Mounting structure and accessories",
  lead: "Structure, cables, breakers, earthing and protection hold the system together and keep it safe.",
  image: pics.panel,
  blocks: [
    { type: "prose", heading: "The parts that are not panels", paragraphs: [
      "A solar system is more than panels and an inverter. The other parts decide if it survives a storm, trips for no reason or is safe to touch. A cheap quote often cuts corners here, because you cannot see these parts once the job is done.",
      "SolarLink supplies and installs the whole system. Our shops and online store sell mounting structures, DC wires, AC cables, AC and DC breakers, lightning arresters, earthing wire and earthing chemical.",
    ] },
    { type: "facts", heading: "What to look at", items: [
      { label: "Structure", value: "Roof or ground mounting: material, thickness, coating, tilt and how it is fixed" },
      { label: "Cabling", value: "DC solar cable and AC cable, breakers and combiner boxes, sized for current and length" },
      { label: "Protection", value: "DC and AC surge protection, isolators and fuses" },
      { label: "Earthing", value: "Earth pits, wire size and a written resistance reading" },
      { label: "Lightning", value: "Where the site needs it, a lightning arrestor and bonding" },
      { label: "Monitoring", value: "Data logger or wifi stick, meters and signs" },
    ] },
    { type: "prose", heading: "Mounting structure", paragraphs: [
      "The structure holds the panels at a fixed tilt and carries them through wind. In Pakistan it is usually hot-dip galvanised steel or aluminium. Steel is strong and cheaper. Aluminium is light and does not rust, and is often used on tilted roofs. The coating thickness and the bolts matter more than the colour.",
      "Tilt is usually close to the latitude: about 28 to 30 degrees for Lahore and Islamabad per Global Solar Atlas. Use a lower tilt where the roof is windy or you want more summer output.",
    ] },
    { type: "prose", heading: "Cables, breakers and combiner boxes", paragraphs: [
      "DC cable from the panels is a special type. It resists sun, has double insulation and handles roof heat. Ordinary house wire cracks in the sun. The cable is sized so little voltage is lost. Breakers and fuses protect the wiring, and a combiner box joins several panel strings in a weatherproof box.",
      "Use the same make of connector on both sides of a joint. Mixed connectors are a known cause of heat and fire.",
    ] },
    { type: "prose", heading: "Surge protection and earthing", paragraphs: [
      "Surge protection takes the spike from a nearby lightning strike. Earthing gives a fault current a safe path, and matters most in dry ground. The installer should measure the earth resistance and write it down. Ask to see the reading.",
      "Lightning protection depends on the site. A tall isolated building or open farm array may need an arrestor. A house among taller buildings may not.",
    ] },
    { type: "prose", heading: "What a quote should list", paragraphs: [
      "A complete quote names the structure material and coating, the cable type and size, the breakers, the surge protection, the earthing and the monitoring. If it only says structure and wiring included, ask for the list.",
      stock,
    ] },
    faq("Questions about mounting and accessories", [
      ["Do you supply the structure and cables?", "Yes, we supply and install the whole system. Ask us what your design needs."],
      ["Galvanised steel or aluminium structure?", "Both work. Galvanised steel is strong and cheaper. Aluminium is light and does not rust. The coating and the bolts matter more than the metal."],
      ["What is the right tilt for panels?", "Close to the latitude gives the best yearly output, about 28 to 30 degrees in Lahore and Islamabad per Global Solar Atlas. A lower tilt suits windy roofs."],
      ["Why does the cable matter?", "Solar cable must survive sun and heat for decades. Thin cable wastes energy and runs hot, and ordinary wire cracks in the sun."],
      ["Do I need surge protection and earthing?", "Yes. They protect the inverter and the people in the building, and they cost little next to the equipment they guard."],
      ["Can I reuse my old structure?", "Only after a check for rust and strength. If it has rusted, bent or shifted, replace it."],
    ]),
    { type: "links", heading: "Read next", items: [
      { label: "Solar panels", text: "How to choose and compare them.", href: "/products/solar-panels/" },
      { label: "Inverters", text: "Types, ratings and what to check.", href: "/products/inverters/" },
      { label: "Industrial solar", text: "How we plan large roofs and ground arrays.", href: "/services/industrial-solar/" },
    ] },
  ],
  related: [{ label: "All products", href: "/products/" }, { label: "Solar systems", href: "/solar-systems/" }, { label: "Residential solar", href: "/services/residential-solar/" }, { label: "Our shops", href: "/outlets/" }, { label: "Get a quote", href: "/get-quote/" }],
}));

export const products: PageDoc[] = [panels, inverters, batteries, accessories];
