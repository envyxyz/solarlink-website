import { outlets } from "@/content";
import { show } from "@/lib/facts";
import { faq, make, pics } from "./shared";
import type { PageBlock, PageDoc } from "../types";

/*
  Seven hub pages (23 Nov 2026 rewrite). Each opens with an intro that answers the hub's own query, then the cards for
  its child pages, then the rest. `from` is the list of docs the hub lists. The card text is each child's lead.
  Sun figures: Global Solar Atlas (World Bank Group, ESMAP, Solargis), read 23 Nov 2026. See docs/research/agy-2026-11-23/sun.md.
*/

type Hub = {
  path: string; title: string; description: string; h1: string; lead: string; heading: string;
  from: PageDoc[]; image?: PageDoc["image"]; before?: PageBlock[]; after?: PageBlock[]; related: { label: string; href: string }[];
};

const hub = (h: Hub): PageDoc => {
  const doc = make({
    path: h.path, kind: "hub", title: h.title, description: h.description, h1: h.h1, lead: h.lead, image: h.image,
    blocks: [...(h.before ?? []), { type: "links", heading: h.heading, items: h.from.map((d) => ({ label: d.h1, text: d.lead, href: d.path, image: d.image, backdrop: d.backdrop })) }, ...(h.after ?? [])],
    related: h.related,
  });
  // Changed by the client answers of 3 Dec 2026.
  return ["/products/", "/outlets/"].includes(h.path) ? { ...doc, lastmod: "2026-12-03" } : doc;
};

const quote = { label: "Get a quote", href: "/get-quote/" };

/** One street address line per outlet, from the confirmed facts. */
const outletLines = outlets.map((o) => {
  const a = show(o.addressLines);
  return a ? `${o.city}: ${a.join(", ")}.` : `${o.city}.`;
});

export const hubs = (all: { services: PageDoc[]; systems: PageDoc[]; products: PageDoc[]; outlets: PageDoc[]; projects: PageDoc[]; guides: PageDoc[]; articles: PageDoc[] }) => [
  hub({
    path: "/services/", title: "Solar Services in Pakistan | SolarLink",
    description: "Solar services in Pakistan from SolarLink: homes, businesses, industry and farms, plus net metering filed for you. Shops in Lahore, Islamabad and Sargodha.",
    h1: "Solar services", heading: "What we do", image: pics.homes, from: all.services,
    lead: "Solar for homes, businesses, industry and farms, plus the net metering paperwork.",
    before: [
      { type: "feature", heading: "Solar for every building", text: "Every system starts from your bill and your roof. We survey the site, size the system, install it and file the net metering application.", tone: "night" },
      { type: "prose", heading: "Which service fits you", paragraphs: [
        "We split the pages by customer, because homes, shops, factories and farms use power at different times. Homes want a lower bill and sometimes backup in a power cut. Shops use power while open. Factories have big loads. Farms care about the pump.",
        "By size: homes from 1.2 kW to 25 kW, commercial 25 kW to 100 kW, industrial 100 kW to 1 MW, and solar tubewells from 3.5 HP to 45 HP. Net metering is its own job, and we file it for you.",
      ] },
    ],
    after: [
      { type: "steps", heading: "How every job runs", items: [
        { title: "Send a recent bill", text: "A photo of your last electricity bill is enough to start." },
        { title: "Free site survey", text: "We check the roof or ground, shade, meter and electrical panel. The survey is free." },
        { title: "Design and written PDF quotation", text: "You get the system size, the equipment by model and an itemised quotation as a PDF." },
        { title: "Supply and installation", text: "We install the panels, inverter, structure and cables on site." },
        { title: "Net metering and after-sales", text: "We file the application and look after the system once it is running." },
      ] },
      faq("Questions about our services", [
        ["Which cities do you work in?", "We have a shop in Lahore, one in Islamabad and one in Sargodha. If your site is outside those cities, message the nearest shop and ask."],
        ["Can I only buy panels or an inverter?", "Yes. The shops also sell panels, inverters and batteries over the counter. Stock changes, so ask what is available before you visit."],
        ["Who files the net metering application?", "We do. We prepare the file, submit it and follow it through inspection and the two-way meter."],
        ["How do I get a price?", "Send a recent bill. We do not list prices on the site, because the cost depends on size, inverter type, battery and structure. We quote for your roof instead of guessing."],
      ]),
    ],
    related: [quote, { label: "Solar systems", href: "/solar-systems/" }, { label: "Net metering guide", href: "/net-metering-guide/" }, { label: "Our outlets", href: "/outlets/" }],
  }),
  hub({
    path: "/solar-systems/", title: "Solar System Price in Pakistan | SolarLink",
    description: "What decides the price of a solar system in Pakistan, how on-grid, hybrid and off-grid differ, and what 3 to 20 kW makes. Quotes follow a site survey.",
    h1: "Solar systems", heading: "Types and sizes", image: pics.homes, from: all.systems,
    lead: "By type and by size. We quote prices after a survey, so none are listed here.",
    before: [
      { type: "prose", heading: "What a solar system costs, and why we don't print a number", paragraphs: [
        "People search for \"solar system price in Pakistan\", but no single figure is right. Panel and inverter prices move with the rupee, and two houses can need different structures and cables. A printed price would soon be wrong.",
        "Here is what decides the price. First the size in kW. Then the type: on-grid costs least, hybrid costs more, off-grid needs the biggest battery. Panel and inverter brand, the roof type, cable length, protection and net metering paperwork also count. Send a recent bill and we give one itemised quote after a survey.",
      ] },
      { type: "prose", heading: "Pick a type, then a size", paragraphs: [
        "The three type pages explain how each system works and who it suits. The five size pages show what each kW band is used for. We supply home systems from 1.2 kW to 25 kW, commercial from 25 kW to 100 kW and industrial from 100 kW to 1 MW, each after a free site survey and with a written PDF quotation.",
      ] },
      { type: "facts", heading: "What a system makes in a year", items: [
        { label: "3 kW", value: "About 4,400 kWh a year in Lahore" },
        { label: "5 kW", value: "About 7,300 kWh a year in Lahore" },
        { label: "10 kW", value: "About 14,700 kWh a year in Lahore" },
        { label: "15 kW", value: "About 22,000 kWh a year in Lahore" },
        { label: "20 kW", value: "About 29,300 kWh a year in Lahore" },
      ] },
      { type: "prose", paragraphs: [
        "These come from the Global Solar Atlas (World Bank Group, ESMAP and Solargis, read 23 November 2026). It gives Lahore about 1,466 kWh per kW of panels a year for a fixed, south-facing array at its best tilt. Islamabad is about 6% higher (1,559) and Sargodha about 3% higher (1,513). A shaded, flat or dusty roof will make less. Use these numbers to compare sizes, not as a promise.",
      ] },
    ],
    after: [
      { type: "diagram", heading: "How the power flows", mode: "hybrid" },
      { type: "sizing", heading: "Size it from your bill", lead: "Move the slider to see a rough system size for your bill. It is an estimate. The site survey confirms it." },
      faq("Questions about solar systems", [
        ["Which type should I choose?", "Choose on-grid if power cuts are rare and you want the lowest cost. Choose hybrid if you want a battery to keep key loads running in a cut. Choose off-grid only where there is no grid, such as a remote farm or pump."],
        ["Why is there no price on this page?", "Prices change and depend on your roof. We quote after a site survey and write the quote out item by item."],
        ["How big a system do I need?", "It depends on the units on your bill and your roof. Use the slider for an estimate, or send us your bill and we will work it out properly."],
      ]),
    ],
    related: [quote, { label: "Solar calculator", href: "/solar-calculator/" }, { label: "How solar works", href: "/how-solar-works/" }, { label: "Services", href: "/services/" }],
  }),
  hub({
    path: "/products/", title: "Solar Products in Pakistan | SolarLink",
    description: "Solar panels, inverters, batteries, structures, cables and protection from SolarLink's online store and shops in Lahore, Islamabad and Sargodha. Brands listed.",
    h1: "Solar products", heading: "What we supply", image: pics.panel, from: all.products,
    lead: "Panels, inverters, batteries and the parts that hold a system together, from our online store and shops.",
    before: [
      { type: "prose", heading: "What goes into a solar system", paragraphs: [
        "Panels turn sunlight into power. The inverter turns it into the power your building uses. A battery stores extra power on hybrid and off-grid systems. The structure, cables, breakers and earthing hold it together and keep it safe.",
        "Our shops sell these over the counter and also install them. Stock and prices change often, so we do not list them here. Call or message the nearest shop.",
      ] },
      { type: "prose", heading: "The full range", paragraphs: [
        "Solar panels; hybrid, on-grid and PV inverters; lithium-ion batteries and UPS; mounting structures; DC wires and AC cables; AC and DC breakers; lightning arresters; and earthing wire and earthing chemical. Panels: Canadian, Jinko, JA, LONGi, Risen, Trina, Jolywood, Aiko and Astronergy. Inverters: Huawei, Sungrow, GoodWe, Growatt, Solis, Solax, Inverex, Solarmax, Maxpower, Infinix, Fronus, Crown and Coretech.",
      ] },
      { type: "prose", heading: "Distributor and quotes", paragraphs: [
        "SolarLink is an authorised distributor for Fronus, Jolta Batteries, Solarmax, Infinix, Maxpower, GWM Batteries, Maxify Batteries, WSE (Renesola), Hopetrek, Voltax Power, Baykee, Novatech and Trox.",
        "When you compare quotes, compare the same things: the make and model, the rating, the data sheet and the maker's written warranty. A low price that leaves out the structure or protection is not the same offer.",
      ] },
    ],
    after: [
      { type: "shop", heading: "Panels in the shops", category: "panels" },
      { type: "brands", heading: "Brands" },
      faq("Questions about products", [
        ["Do you sell products without installing them?", "Yes. The shops sell panels, inverters, batteries and other items such as UPS units over the counter."],
        ["Which brands do you sell?", "Panels: Canadian, Jinko, JA, LONGi, Risen, Trina, Jolywood, Aiko and Astronergy. Inverters: Huawei, Sungrow, GoodWe, Growatt, Solis, Solax, Inverex, Solarmax, Maxpower, Infinix, Fronus, Crown and Coretech. Stock changes, so ask the shop or check the online store."],
        ["Which brands are you an authorised distributor for?", "Fronus, Jolta Batteries, Solarmax, Infinix, Maxpower, GWM Batteries, Maxify Batteries, WSE (Renesola), Hopetrek, Voltax Power, Baykee, Novatech and Trox."],
        ["What warranty do the products carry?", "Panels have a 12-year product warranty and a 25-year performance warranty. Inverters rated IP20 or IP21 have 2 years on parts. Inverters rated IP65 or IP66 have 5 years with replacement. Lithium-ion batteries have a replacement warranty of at least 5 years, and some inverter and battery combinations up to 10 years. The installation work warranty is 60 to 180 days, depending on system size."],
        ["Can you check a quote I already have?", "Yes, send it to us. We will check that the parts, structure and protection are all listed, and tell you what is missing."],
      ]),
    ],
    related: [quote, { label: "Solar systems", href: "/solar-systems/" }, { label: "Our outlets", href: "/outlets/" }, { label: "Solar calculator", href: "/solar-calculator/" }],
  }),
  hub({
    path: "/outlets/", title: "Outlets in Lahore, Islamabad and Sargodha | SolarLink",
    description: "Find a SolarLink shop: the Lahore shop on The Mall, plus shops in Islamabad (I-14/3) and Sargodha (Company Bagh). Call, message or walk in.",
    h1: "Outlets", heading: "Find a shop", image: pics.hero, from: all.outlets,
    lead: "Our shops in Lahore, Islamabad and Sargodha.",
    before: [
      { type: "prose", heading: "Where to find SolarLink", paragraphs: [
        "SolarLink has three shops: Lahore (on The Mall), Islamabad and Sargodha. Each one sells panels, inverters and batteries, installs systems and files net metering applications. Walk in, call or message on WhatsApp.",
        `Addresses: ${outletLines.join(" ")} Phone numbers, WhatsApp numbers and opening hours are on each shop's page.`,
      ] },
      { type: "prose", heading: "Which shop to pick", paragraphs: [
        "Pick the shop nearest your property. It knows your electricity company: LESCO in Lahore, IESCO in Islamabad and FESCO in Sargodha. If you are between two, call the one that is easier to reach and ask if they cover your area.",
      ] },
    ],
    after: [
      faq("Questions about our shops", [
        ["Can I just walk in?", "Yes. Opening hours are on each shop's page. If you want to see a particular product, call or message first to save a wasted trip."],
        ["Do all shops do the same work?", "They sell products, install systems and file net metering applications. The Sargodha shop also works on farm and tubewell systems."],
        ["Where is the Lahore shop?", "At Munawar Center, on The Mall, opposite the State Bank building. It is the only SolarLink shop in Lahore."],
        ["Do you have a shop where I live?", "The Islamabad outlet also serves Rawalpindi, Taxila and nearby cities. Elsewhere, message the nearest shop and ask if we can cover your site."],
      ]),
    ],
    related: [quote, { label: "Contact us", href: "/contact-us/" }, { label: "Services", href: "/services/" }, { label: "Solar systems", href: "/solar-systems/" }],
  }),
  hub({
    path: "/projects/", title: "Solar Installation Projects in Punjab & Islamabad",
    description: "Ten solar projects from the old SolarLink site in Lahore, Islamabad and Sargodha, kept as drafts until each owner confirms photos and details.",
    h1: "Projects", heading: "Recent work", from: all.projects,
    lead: "Ten systems from the old SolarLink site. They stay as drafts until each owner confirms the details and photos.",
    before: [
      { type: "prose", heading: "Solar installation projects across Punjab and Islamabad", paragraphs: [
        "Five projects are in Lahore (Bahria Town Phase 2, DHA Phase 5, Gulberg III, Johar Town and Model Town). Three are in the Islamabad area (Bahria Town Phase 6, Sector I-14/3 and the PWD housing scheme). Two are near Company Bagh in Sargodha. Sizes run from 4.5 kW to 20 kW: on-grid and hybrid homes, a commercial roof and a farm tubewell.",
        "These are drafts. We kept the place, size, system type and property type. We left out every saving, quote and photo until the client confirms the job and sends real material.",
      ] },
      { type: "projects", heading: "Recent work" },
    ],
    after: [
      faq("Questions about our projects", [
        ["Are these real installations?", "The old site listed them as real jobs. We have not yet confirmed the details or the owners' agreement, so these are drafts and we repeat no figures."],
        ["Can I visit a system like mine?", "Ask your nearest shop. A visit depends on the owner agreeing."],
        ["Will you add more projects?", "Yes, once the client confirms them with photos and details. Each will have its own page."],
      ]),
    ],
    related: [quote, { label: "Our outlets", href: "/outlets/" }, { label: "Solar systems", href: "/solar-systems/" }, { label: "Services", href: "/services/" }],
  }),
  hub({
    path: "/resources/", title: "Solar Resources: Guides for Pakistan | SolarLink",
    description: "Solar resources for Pakistan: plain guides on how solar works and how net metering runs, plus calculators and short answers to the questions people ask first.",
    h1: "Solar resources", heading: "Read the guides", from: all.guides,
    lead: "Plain explanations of how solar works and how net metering runs.",
    before: [
      { type: "prose", heading: "Where to start", paragraphs: [
        "New to solar? Begin with how solar works. It explains the parts and how on-grid, hybrid and off-grid differ. If you already want solar and need to deal with the electricity company, read the net metering guide. The FAQs give short answers.",
        "The calculators help with numbers. They turn a bill into a rough system size, add up what you want to run, and show how long a battery will last. They are estimates. The survey gives the final answer.",
      ] },
    ],
    after: [
      faq("Questions about the guides", [
        ["Are the guides specific to Pakistan?", "Yes. They follow Pakistani rules and the electricity companies in our three cities. Where NEPRA sets a rule, the guide names the notification."],
        ["How current is the net metering guide?", "NEPRA replaced its 2015 net metering rules with the Prosumer Regulations 2026. We write against the new text and mark its date. Check nepra.org.pk for the latest."],
        ["Can I ask a question that isn't answered?", "Message the nearest shop. If many people ask the same thing, we will add it to the guides."],
      ]),
    ],
    related: [quote, { label: "Solar calculator", href: "/solar-calculator/" }, { label: "Solar blog", href: "/blog/" }, { label: "FAQs", href: "/faqs/" }],
  }),
  hub({
    path: "/blog/", title: "Solar Energy Blog - Tips, News & Guides | SolarLink",
    description: "Solar energy blog for Pakistan: tips and guides on sizing, brands, net metering and upkeep, with sourced numbers. Read it before you sign a quote.",
    h1: "Solar blog", heading: "Latest posts", from: all.articles,
    lead: "Short reads on choosing, sizing and looking after a solar system.",
    before: [
      { type: "prose", heading: "What the blog covers", paragraphs: [
        "Each post answers one question. Some help you choose: what size, which type, which brands, and what warning signs to watch for. Some cover net metering, such as what LESCO asks for. Some cover running a system, from cleaning to working out when it pays for itself.",
        "We try to source our numbers. A tariff has its date, a rule names the NEPRA notification, and sun data names its source. If a number has no source, treat it as a rough guide and ask us.",
      ] },
    ],
    after: [
      faq("Questions about the blog", [
        ["How often do you post?", "When we have something worth saying. There is no fixed schedule."],
        ["Can I suggest a topic?", "Yes. Message a shop with the question you wish someone had answered before you bought."],
      ]),
    ],
    related: [quote, { label: "Solar guides", href: "/resources/" }, { label: "Solar calculator", href: "/solar-calculator/" }, { label: "FAQs", href: "/faqs/" }],
  }),
];
