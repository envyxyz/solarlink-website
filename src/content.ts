/*
  The single source for every business fact and all copy.
  Facts are { value, confirmed, source }. A node with `confirmed: false` is never shown
  in a production build (see src/lib/facts.ts); scripts/check-content.mjs enforces that.
  Facts come from ../growth/Notes/Business Profile.md only. "Website says" = confirmed: false.
  This file is read by Node directly (type stripping): use `import type` and relative `.ts` imports only.
*/

export type Fact<T = string> = {
  value: T;
  confirmed: boolean;
  source: string;
  /**
   * An unconfirmed value that production may show because the UI labels the result as an estimate and
   * names the assumption (the sizing constants). check-content and show() both honour it.
   */
  shownAsEstimate?: boolean;
};
/** A content object that is itself a claim (a service, a brand). Same rule as a Fact. */
export type Flagged = { confirmed: boolean; source: string };

import { brandLogos, type BrandLogo } from "./content/brand-logos.ts";

export const PLACEHOLDER = "[confirm with client]";

const CLIENT = "Client, WhatsApp, 16 Nov 2026";
const AMEER = "Ameer, 13 Nov 2026 (Business Profile)";
const WEB = "Website says (solarlink.com.pk crawl, 13 Nov 2026), Business Profile. Unconfirmed";
const TODO = "Business Profile: nothing on file. Ask the client";
const SHEET = "Client fact sheet, 30 Nov 2026 (growth/Documents/SolarLink Fact Sheet from client - 30 Nov.pdf)";

const ANSWERS = "Client answers, 3 Dec 2026 (growth/Documents/SolarLink Fact Sheet and Answers from client - 3 Dec.pdf)";

const ok = <T>(value: T, source: string): Fact<T> => ({ value, confirmed: true, source });
const web = <T>(value: T, source = WEB): Fact<T> => ({ value, confirmed: false, source });
const estimate = <T>(value: T, source: string): Fact<T> => ({ value, confirmed: false, shownAsEstimate: true, source });
const todo = (): Fact<string> => ({ value: PLACEHOLDER, confirmed: false, source: TODO });

export type OutletSlug = "lahore" | "islamabad" | "sargodha";

export type Outlet = {
  slug: OutletSlug;
  city: string;
  role: "outlet";
  status: "live";
  addressLines: Fact<string[]>;
  /** One-line address for the footer. */
  footerAddress: Fact<string>;
  postcode: Fact<string>;
  phones: Fact<string[]>;
  whatsapp: Fact<string>;
  /** A second WhatsApp number, listed on the outlet page only; buttons use `whatsapp`. */
  altWhatsapp?: Fact<string>;
  hours: Fact<string>;
  /** The part of town, for the short area line on the homepage. */
  area: Fact<string>;
  geo: Fact<{ lat: number; lng: number } | null>;
  mapUrl: Fact<string | null>;
  path: string;
};

const hours = () => ok("Mon to Sat 10:00 AM to 8:00 PM, Sunday closed", "Client fact sheet, 30 Nov 2026 (growth/Documents/SolarLink Fact Sheet from client - 30 Nov.pdf)");
/** Islamabad and Sargodha close on Friday and open on Sunday. */
const hoursFriOff = () => ok("Sat to Thu 10:00 AM to 8:00 PM, Friday closed", ANSWERS);
const noGeo = (): Fact<{ lat: number; lng: number } | null> => ({ value: null, confirmed: false, source: "Map pins: ask the client" });
const noMap = (): Fact<string | null> => ({ value: null, confirmed: false, source: "Map link: ask the client" });

export const outlets: Outlet[] = [
  {
    slug: "lahore",
    city: "Lahore",
    role: "outlet",
    status: "live",
    addressLines: ok(
      ["Shop No. 05, Munawar Center", "Opp. State Bank Building, 30-The Mall Road", "Lahore"],
      "Client, on WhatsApp, 16 Nov 2026 (Munawar Center is the only Lahore shop)",
    ),
    footerAddress: ok("Shop No. 05, Munawar Center, Opp. SBP Building, Mall Road", "Client, on WhatsApp, 16 Nov 2026 (Munawar Center is the only Lahore shop)"),
    area: ok("The Mall", "Client, on WhatsApp, 16 Nov 2026 (Munawar Center, The Mall)"),
    postcode: ok("54000", ANSWERS),
    phones: ok(["042-37117713", "042-37117714", "0321-8425777"], "Client fact sheet, 30 Nov 2026 (growth/Documents/SolarLink Fact Sheet from client - 30 Nov.pdf)"),
    whatsapp: ok("0325-8425777", "Client fact sheet, 30 Nov 2026 (growth/Documents/SolarLink Fact Sheet from client - 30 Nov.pdf)"),
    hours: hours(),
    geo: { value: { lat: 31.5651, lng: 74.3578 }, confirmed: false, source: "Old site schema, unverified" },
    mapUrl: noMap(),
    path: "/outlets/lahore/",
  },
  {
    slug: "islamabad",
    city: "Islamabad",
    role: "outlet",
    status: "live",
    addressLines: ok(["House No. 514, North Service Road", "Sector I-14/3", "Islamabad"], "Client, on WhatsApp, 16 Nov 2026"),
    footerAddress: ok("House No. 514, North Service Road, Sector I-14/3", "Client, on WhatsApp, 16 Nov 2026"),
    area: ok("I-14", "Client, on WhatsApp, 16 Nov 2026 (Sector I-14/3)"),
    postcode: ok("44000", SHEET),
    phones: ok(["051-5204555", "0339-3555000"], "Client, on WhatsApp, 30 Nov 2026 (company outlet numbers)"),
    whatsapp: ok("0339-3555111", "Client fact sheet, 30 Nov 2026 (growth/Documents/SolarLink Fact Sheet from client - 30 Nov.pdf)"),
    altWhatsapp: ok("0323-5551795", SHEET),
    hours: hoursFriOff(),
    geo: noGeo(),
    mapUrl: noMap(),
    path: "/outlets/islamabad/",
  },
  {
    slug: "sargodha",
    city: "Sargodha",
    role: "outlet",
    status: "live",
    addressLines: ok(["Block No. 05, Aslahy Wali Gali", "Near Company Bagh", "Sargodha"], "Client, on WhatsApp, 16 Nov 2026"),
    footerAddress: ok("Block No. 05, Aslahy Wali Gali, Near Company Bagh", "Client, on WhatsApp, 16 Nov 2026"),
    area: ok("Company Bagh", "Client, on WhatsApp, 16 Nov 2026 (near Company Bagh)"),
    postcode: ok("40100", SHEET),
    phones: ok(["048-3720111", "0313-7084973"], "Client, on WhatsApp, 30 Nov 2026 (company outlet numbers)"),
    whatsapp: ok("0313-7084973", "Client fact sheet, 30 Nov 2026 (growth/Documents/SolarLink Fact Sheet from client - 30 Nov.pdf)"),
    hours: hoursFriOff(),
    geo: noGeo(),
    mapUrl: noMap(),
    path: "/outlets/sargodha/",
  },
];

export const storeUrl = ok(STORE_URL, "Ameer, 30 Nov 2026: Shopify store on the store subdomain");

export const business = {
  name: ok("SolarLink", "Business Profile, Identity: name confirmed, keep"),
  legalName: todo(),
  ntn: todo(),
  founded: ok(2018, "Client fact sheet, 30 Nov 2026: in the solar business since 2018; company established 2023"),
  established: ok(2023, SHEET),
  /** The registered entities. legalName is not shown. */
  entities: ok(["Solarlink (sole proprietor)", "Solarlink SMC PVT LTD", "Solarlink PVT LTD"], SHEET),
  registeredWith: ok("SECP and FBR", SHEET),
  teamSize: ok({ min: 26, max: 50 }, SHEET),
  awards: ok(["FAKT Exhibition shield, 10 to 12 March 2023", "FAKT Exhibition shield, 27 to 29 February 2024", "Growatt Platinum Partner 2026"], SHEET),
  domain: ok("solarlink.com.pk", "Business Profile, Identity"),
  siteUrl: ok("https://solarlink.com.pk", "Business Profile, Identity (apex, https)"),
  email: ok("info@solarlink.com.pk", "Client fact sheet, 30 Nov 2026 (growth/Documents/SolarLink Fact Sheet from client - 30 Nov.pdf)"),
  contactPerson: ok("Abdul Ghaffar", ANSWERS),
  contactRole: ok("Managing Director and co-founder", SHEET),
  ga4Id: web("G-50GMQWKL7R", "docs/PRD.md open question 10: confirm the client owns this property"),
  locale: "en-PK",
  socials: [
    ok({ name: "Facebook", url: "https://facebook.com/solarlinkpk" }, "Client fact sheet, 30 Nov 2026 (growth/Documents/SolarLink Fact Sheet from client - 30 Nov.pdf)"),
    ok({ name: "Instagram", url: "https://instagram.com/solarlinkpk" }, "Client fact sheet, 30 Nov 2026 (growth/Documents/SolarLink Fact Sheet from client - 30 Nov.pdf)"),
    ok({ name: "LinkedIn", url: "https://linkedin.com/company/solarlinkpk" }, "Client fact sheet, 30 Nov 2026 (growth/Documents/SolarLink Fact Sheet from client - 30 Nov.pdf)"),
    ok({ name: "Pinterest", url: "https://pinterest.com/solarlinkpk" }, "Client fact sheet, 30 Nov 2026 (growth/Documents/SolarLink Fact Sheet from client - 30 Nov.pdf)"),
    ok({ name: "TikTok", url: "https://tiktok.com/@solarlink.pk" }, "Client fact sheet, 30 Nov 2026 (growth/Documents/SolarLink Fact Sheet from client - 30 Nov.pdf)"),
    ok({ name: "YouTube", url: "https://youtube.com/@Solarlinkcompanyofficial" }, "Client fact sheet, 30 Nov 2026 (growth/Documents/SolarLink Fact Sheet from client - 30 Nov.pdf)"),
  ],
  // Written from confirmed facts only: services listed by Ameer (13 Nov 2026) and outlets confirmed 16 Nov 2026.
  descriptions: {
    short: ok(
      "SolarLink installs solar for homes, businesses and industry, handles net metering, and sells panels, inverters and batteries. Lahore, Islamabad, Sargodha.",
      `${AMEER}; ${CLIENT}`,
    ),
    medium: ok(
      "SolarLink designs and installs solar systems for homes, shops, offices and factories, and looks after net metering and after-sales support. We also supply solar panels, inverters, batteries and UPS over the counter. Visit us in Lahore, Islamabad or Sargodha.",
      `${AMEER}; ${CLIENT}`,
    ),
    long: ok(
      "SolarLink is a solar company with company outlets in Lahore, Islamabad and Sargodha. We install solar systems for homes and for commercial and industrial sites, file net metering applications and give after-sales support, with monthly and yearly plans for maintenance and solar panel washing. We also supply solar panels, inverters and batteries, and other appliances such as UPS. Visit the Lahore outlet at Munawar Center, The Mall, Lahore, or the Islamabad and Sargodha outlets.",
      `${AMEER}; ${CLIENT}; ${ANSWERS}`,
    ),
  },
};

/** The homepage numbers (section 3). Only confirmed ones show as numbers; with fewer than two the section shows the cities instead. */
export const aboutStats: { stat: Fact<string | number>; label: string }[] = [
  { stat: ok(outlets.length, CLIENT), label: "Cities with a SolarLink shop" },
  { stat: ok(2018, SHEET), label: "In the solar business since" },
  { stat: ok("110 MW", SHEET), label: "Installed in total, approximately" },
  { stat: ok("26 to 50", SHEET), label: "People in the team" },
];

export type Service = Flagged & { slug: string; title: string; short: string; path: string };

export const services: Service[] = [
  { slug: "residential-solar", title: "Solar for homes", short: "Home systems, sized to your bill, supplied and installed.", path: "/services/residential-solar/", confirmed: true, source: AMEER },
  { slug: "commercial-solar", title: "Solar for business", short: "Shops, offices and commercial sites.", path: "/services/commercial-solar/", confirmed: true, source: AMEER },
  { slug: "industrial-solar", title: "Solar for industry", short: "Factories and large-scale plants.", path: "/services/industrial-solar/", confirmed: true, source: AMEER },
  { slug: "agricultural-solar", title: "Solar for farms and tubewells", short: "Farm power and solar tubewells.", path: "/services/agricultural-solar/", confirmed: true, source: SHEET },
  { slug: "net-metering-support", title: "Net metering support", short: "The application, approval and commissioning, filed for you.", path: "/services/net-metering-support/", confirmed: true, source: AMEER },
];

/** `logo` comes from scripts/brand-logos.mjs. Without one, `wdth` and `weight` set the name in type (Mona Sans axes). */
export type Brand = Flagged & { name: string; group: "inverter" | "panel"; logo?: BrandLogo; wdth: number; weight: number };
const brandRows: [string, number, number][] = [
  // Inverter brands sold, then panel brands sold (client fact sheet).
  ["Huawei", 90, 600],
  ["Sungrow", 110, 700],
  ["GoodWe", 105, 700],
  ["Growatt", 125, 800],
  ["Solis", 100, 700],
  ["Solax", 115, 650],
  ["Inverex", 90, 700],
  ["Solarmax", 110, 650],
  ["Maxpower", 125, 800],
  ["Infinix", 100, 600],
  ["Fronus", 100, 700],
  ["Crown", 110, 800],
  ["Coretech", 90, 600],
  ["Canadian Solar", 110, 650],
  ["Jinko", 125, 800],
  ["JA Solar", 105, 700],
  ["LONGi", 125, 800],
  ["Risen", 90, 700],
  ["Trina", 115, 650],
  ["Jolywood", 100, 600],
  ["Aiko", 125, 800],
  ["Astronergy", 100, 700],
];
const panelsFrom = brandRows.findIndex(([name]) => name === "Canadian Solar");
export const brands: Brand[] = brandRows.map(([name, wdth, weight], i) => ({
  name,
  group: i < panelsFrom ? "inverter" : "panel",
  logo: brandLogos[name.toLowerCase().replaceAll(" ", "-")],
  wdth,
  weight,
  confirmed: true,
  source: name === "Astronergy" ? "Client on WhatsApp, 3 Dec 2026 (sent the logo)" : SHEET,
}));

// Products, projects, reviews and questions live in src/content/home/*.ts (re-exported below).
export const reviewSummary = { rating: todo(), count: todo(), asOf: todo() };
/** Where "Read our reviews on Google" points. Hidden until the client gives the Lahore listing's reviews URL. */
export const googleReviewsUrl: Fact<string> = todo();

export const sizing = {
  // Unconfirmed starting constants. Shown in production only because the hero labels the result as an
  // estimate and names these assumptions (hero.assumptions in content/home.ts).
  ratePerUnit: estimate(50, "docs/HOMEPAGE.md starting constant. Client has not confirmed rates"),
  sunHours: estimate(5, "docs/HOMEPAGE.md starting constant, unconfirmed"),
  performanceRatio: estimate(0.78, "docs/HOMEPAGE.md starting constant, unconfirmed"),
  panelWatts: estimate(580, "Business Profile: Canadian Solar 580 W, website says"),
  // Slider ranges (docs/HOMEPAGE.md section 1).
  rs: { min: 5000, max: 300000, step: 1000, start: 45000 },
  units: { min: 100, max: 5000, step: 50 },
  /** Roof corners inside the parapet, percent of the hero image: left, back, right, front. */
  roof: { tl: [46.8, 25.2], tr: [65.6, 16.2], br: [94.4, 20.9], bl: [80.0, 37.6] } as const,
  /** Flat roof plane in plane units; panels are portrait 1:2. Fill order starts at the front corner. */
  grid: { w: 1000, h: 1180, panelW: 100, panelH: 200, gap: 10, cols: 8, rows: 5 },
};

/** The brand wordmark for structured data (Organization logo). */
export const logo = { path: "/images/brand/logo.png" };

/** The share image (Open Graph and Twitter). The live site's own banner, kept at its live path. */
export const ogImage = {
  path: "/images/brand/og-banner.jpg",
  width: 1200,
  height: 630,
  alt: "SolarLink: Solar Solution & Installation",
};

/** Browser chrome colour and the web app manifest (brand tokens --surface and --night in src/styles/tokens.css). */
export const pwa = {
  // meta theme-color and the manifest cannot read CSS variables, so the two token values are mirrored here.
  // eslint-disable-next-line local/no-raw-hex
  themeLight: "#fdfdfb",
  // eslint-disable-next-line local/no-raw-hex
  themeDark: "#171d15",
  shortName: "SolarLink",
  description: "Solar solutions and installation in Pakistan: Lahore, Islamabad and Sargodha.",
};

export type SeoEntry = {
  path: string;
  title: string;
  description: string;
  h1: string;
  /** Date the content last changed (YYYY-MM-DD). Feeds sitemap lastmod. */
  lastmod: string;
  indexable: boolean;
};

export const seo: Record<string, SeoEntry> = {
  home: {
    path: "/",
    title: "Solar Company in Pakistan | Solar Solutions | SolarLink",
    description:
      "SolarLink sizes, supplies and installs solar for homes, businesses and industry. Shops in Lahore, Islamabad and Sargodha. Get a free site survey.",
    h1: "Solar sized to your bill.",
    lastmod: "2026-12-03",
    indexable: true,
  },
  notFound: {
    path: "/404/",
    title: "Page not found | SolarLink",
    description: "This page does not exist. Start from the home page to find a service, a product or a shop.",
    h1: "We could not find that page",
    lastmod: "2026-11-16",
    indexable: false,
  },
};

export { ui, awaiting, priceMode, type PriceMode } from "./content/ui.ts";
export { nav, footer } from "./content/nav.ts";
export { hero, belt } from "./content/home.ts";
export { about } from "./content/home/about.ts";
export { servicesSection } from "./content/home/services.ts";
export { link } from "./content/home/link.ts";
export { shopSection, type ShopCategory } from "./content/home/shop.ts";
export { projectsSection, type ProjectItem } from "./content/home/projects.ts";
export { reviewsSection, type ReviewItem } from "./content/home/reviews.ts";
export { outletsSection } from "./content/home/outlets.ts";
export { faqSection, type FaqItem } from "./content/home/faq.ts";
export { closing } from "./content/home/closing.ts";
import { ui, awaiting, priceMode } from "./content/ui.ts";
import { nav, footer, STORE_URL } from "./content/nav.ts";
import { hero, belt } from "./content/home.ts";
import { about } from "./content/home/about.ts";
import { servicesSection } from "./content/home/services.ts";
import { link } from "./content/home/link.ts";
import { shopSection } from "./content/home/shop.ts";
import { projectsSection } from "./content/home/projects.ts";
import { reviewsSection } from "./content/home/reviews.ts";
import { outletsSection } from "./content/home/outlets.ts";
import { faqSection } from "./content/home/faq.ts";
import { closing } from "./content/home/closing.ts";

export const content = { storeUrl, business, outlets, services, brands, reviewSummary, googleReviewsUrl, sizing, aboutStats, nav, footer, hero, belt, about, servicesSection, link, shopSection, projectsSection, reviewsSection, outletsSection, faqSection, closing, seo, ogImage, logo, ui, awaiting, priceMode };
export default content;
