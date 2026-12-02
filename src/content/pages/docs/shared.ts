/*
  Shared bits for the placeholder inner pages. Every doc here is confirmed:false, so it shows in dev and preview builds
  only. The wording states no business fact (no price, warranty, time or count); general solar explanations are plain
  technical background. Photos are stand-ins from the old site and the home page renders (see docs/PHASES.md).
*/
import type { PageDoc, PageImage } from "../types";

export const SRC = "Placeholder written 18 Nov 2026. Wording, photos and details await the client (see src/routes.ts, needs)";
export const LASTMOD = "2026-11-18";

const img = (src: string, alt: string, width = 800, height = 600): PageImage => ({ src, alt, width, height });

export const pics = {
  homes: img("/images/hero-1376.webp", "A solar home at the end of the day", 1376, 774),
  business: img("/images/proj-gulberg-iii-lahore-20kw-commercial-1376.webp", "Miniature model of a commercial building with a rooftop solar array", 1376, 768),
  farms: img("/images/proj-company-bagh-sargodha-10kw-farm-1376.webp", "Miniature model of a farm with solar panels powering a tubewell", 1376, 768),
  netmetering: img("/images/page-net-metering-guide-1376.webp", "Miniature model of a house with solar panels and an electricity meter", 1376, 768),
  panel: img("/images/product-panel-640.webp", "A solar panel", 640, 640),
  inverter: img("/images/product-inverter-640.webp", "A solar inverter", 640, 640),
  battery: img("/images/product-battery-640.webp", "A solar battery", 640, 640),
  hero: img("/images/hero-1376.webp", "A solar home at the end of the day", 1376, 774),
};

/** Placeholder diorama heroes (16:9, see design/img/p-placeholders.txt), by page path. The hero shows them on a 16:9 stage. */
const hero16 = (stem: string, alt: string) => img(`/images/${stem}-1376.webp`, alt, 1376, 768);
const heroes: Record<string, PageImage> = {
  "/outlets/lahore/": hero16("outlet-lahore", "Miniature model of the SolarLink shop in Lahore with solar panels on its roof"),
  "/outlets/islamabad/": hero16("outlet-islamabad", "Miniature model of the SolarLink shop in Islamabad with solar panels on its roof"),
  "/outlets/sargodha/": hero16("outlet-sargodha", "Miniature model of the SolarLink shop in Sargodha with solar panels on its roof"),
  "/projects/bahria-town-phase-2-lahore-10kw/": hero16("proj-bahria-town-phase-2-lahore-10kw", "Miniature model of a home in Bahria Town, Lahore, with a 10 kW solar array on its roof"),
  "/projects/bahria-town-phase-6-islamabad-10kw/": hero16("proj-bahria-town-phase-6-islamabad-10kw", "Miniature model of a home in Bahria Town, Islamabad, with a 10 kW solar array on its roof"),
  "/projects/company-bagh-sargodha-10kw-farm/": hero16("proj-company-bagh-sargodha-10kw-farm", "Miniature model of a farm near Company Bagh, Sargodha, with solar panels powering a tubewell"),
  "/projects/company-bagh-sargodha-4-5kw/": hero16("proj-company-bagh-sargodha-4-5kw", "Miniature model of a small home near Company Bagh, Sargodha, with a 4.5 kW solar array on its roof"),
  "/projects/dha-phase-5-lahore-15kw/": hero16("proj-dha-phase-5-lahore-15kw", "Miniature model of a large house in DHA, Lahore, with a 15 kW solar array on its roof"),
  "/projects/gulberg-iii-lahore-20kw-commercial/": hero16("proj-gulberg-iii-lahore-20kw-commercial", "Miniature model of a commercial building in Gulberg, Lahore, with a 20 kW solar array on its roof"),
  "/projects/johar-town-lahore-4-5kw/": hero16("proj-johar-town-lahore-4-5kw", "Miniature model of a compact home in Johar Town, Lahore, with a 4.5 kW solar array on its roof"),
  "/projects/model-town-lahore-6kw/": hero16("proj-model-town-lahore-6kw", "Miniature model of a home in Model Town, Lahore, with a 6 kW solar array on its roof"),
  "/projects/pwd-rawalpindi-12kw-hybrid/": hero16("proj-pwd-rawalpindi-12kw-hybrid", "Miniature model of a home in a housing scheme near Islamabad with a 12 kW solar array and a battery"),
  "/projects/sector-i14-islamabad-8kw-hybrid/": hero16("proj-sector-i14-islamabad-8kw-hybrid", "Miniature model of a home in Sector I-14, Islamabad, with an 8 kW solar array and a battery"),
  "/blog/growatt-vs-fronus-inverter-comparison/": hero16("blog-growatt-vs-fronus-inverter-comparison", "Miniature model of two solar inverters side by side for comparison"),
  "/blog/how-to-size-solar-system-pakistan/": hero16("blog-how-to-size-solar-system-pakistan", "Miniature model of a house roof being measured for a solar system"),
  "/blog/net-metering-common-mistakes-pakistan/": hero16("blog-net-metering-common-mistakes-pakistan", "Miniature model of a house with solar panels, an inverter and an electricity meter"),
  "/blog/net-metering-lesco-application-guide/": hero16("blog-net-metering-lesco-application-guide", "Miniature model of a solar home linked by power lines to an electricity meter"),
  "/blog/net-metering-vs-battery-storage-pakistan/": hero16("blog-net-metering-vs-battery-storage-pakistan", "Miniature model of a solar home with a meter on one side and a battery on the other"),
  "/blog/on-grid-vs-hybrid-vs-off-grid-pakistan/": hero16("blog-on-grid-vs-hybrid-vs-off-grid-pakistan", "Miniature model of three solar setups: on-grid, hybrid and off-grid"),
  "/blog/solar-installation-red-flags-pakistan/": hero16("blog-solar-installation-red-flags-pakistan", "Miniature model of a rooftop solar installation being inspected"),
  "/blog/solar-panel-brands-comparison-pakistan/": hero16("blog-solar-panel-brands-comparison-pakistan", "Miniature model of several solar panels lined up for comparison"),
  "/blog/solar-panel-cleaning-maintenance-pakistan/": hero16("blog-solar-panel-cleaning-maintenance-pakistan", "Miniature model of a rooftop solar array being cleaned"),
  "/blog/solar-roi-payback-period-pakistan/": hero16("blog-solar-roi-payback-period-pakistan", "Miniature model of a solar home beside a stack of coins"),
  "/projects/": hero16("page-projects", "Miniature model of homes and a farm with solar panels"),
  "/resources/": hero16("page-resources", "Miniature model of a house with solar panels on an open book, beside a pencil and a magnifying glass"),
  "/blog/": hero16("page-blog", "Miniature model of a house with solar panels"),
  "/contact-us/": hero16("page-contact", "Miniature model of a shop counter with a phone and a headset, beside a small building with solar panels"),
  "/faqs/": hero16("page-faqs", "Miniature model of a house with solar panels surrounded by floating speech bubbles"),
  "/financing/": hero16("page-financing", "Miniature model of a house with solar panels beside a wallet, a calculator and a stack of coins"),
  "/warranty-and-support/": hero16("page-warranty-and-support", "Miniature model of a house with solar panels and service equipment"),
  "/how-solar-works/": hero16("page-how-solar-works", "Miniature model of a house with solar panels and an inverter"),
  "/net-metering-guide/": hero16("page-net-metering-guide", "Miniature model of a house with solar panels and an electricity meter"),
};

/** Fills the fields every doc shares. A path with a placeholder hero gets it unless the doc sets its own image. */
export const make = (d: Omit<PageDoc, "lastmod" | "confirmed" | "source">): PageDoc => ({ ...d, image: d.image ?? heroes[d.path], lastmod: LASTMOD, confirmed: false, source: SRC });

/** The free site survey tile in facts blocks: the value books it on WhatsApp. */
export const freeSurvey = {
  label: "Site survey",
  value: "Free",
  whatsapp: {
    message: "Assalam o Alaikum SolarLink. I would like to book the free site survey.",
    ariaLabel: "Free: book the free site survey on WhatsApp",
  },
};

export const faq =(heading: string, rows: [string, string][]) => ({
  type: "faq" as const,
  heading,
  items: rows.map(([question, answer], i) => ({ id: `q${i + 1}`, question, answer })),
});
