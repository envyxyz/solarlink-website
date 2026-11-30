import { shownList } from "@/lib/facts";
import { routes } from "@/routes";
import type { PageBlock, PageDoc } from "../types";
import { articles1 } from "./blog-1";
import { articles2 } from "./blog-2";
import { companyDocs } from "./company";
import { hubs } from "./hubs";
import { outletDocs, projectDocs } from "./places";
import { products } from "./products";
import { guides } from "./reading";
import { services } from "./services";
import { faq, make, pics } from "./shared";
import { systems } from "./systems";
import { tools } from "./tools";

const PENDING = "The full text is being finalised and will be published here.";

const legalFacts = (heading: string, items: [string, string][]): PageBlock => ({
  type: "facts",
  heading,
  items: items.map(([label, value]) => ({ label, value })),
});

const policyDocs: PageDoc[] = [
  make({
    path: "/terms/", kind: "legal",
    title: "SolarLink Terms | SolarLink",
    description: "The terms for using the SolarLink website. The full text is being finalised; this page lists what it will cover.",
    h1: "Terms",
    lead: "These are the terms for using the SolarLink website. The full text is being finalised and is not yet final.",
    blocks: [
      legalFacts("What the terms will cover", [
        ["Using this website", `What you may and may not do on the site. ${PENDING}`],
        ["Information on the site", `How to read the guides, tools and product pages. ${PENDING}`],
        ["Quotes and orders", `How a quote or order is agreed with the shop. ${PENDING}`],
        ["Warranty and support", `Where warranty terms are written down. ${PENDING}`],
        ["Contact", "Questions about these terms can go to your nearest outlet."],
      ]),
      { type: "prose", heading: "Until the text is final", paragraphs: ["Nothing on the website is a binding offer. Ask the shop for any price, availability or warranty term in writing before you decide."] },
    ],
    related: [{ label: "Privacy policy", href: "/privacy-policy/" }, { label: "Contact us", href: "/contact-us/" }],
  }),
  make({
    path: "/privacy-policy/", kind: "legal",
    title: "SolarLink Privacy Policy | SolarLink",
    description: "What the SolarLink website forms collect, and where the full privacy policy stands. The complete text is being finalised.",
    h1: "Privacy policy",
    lead: "This page says what the website forms ask for. The full policy text is being finalised and is not yet final.",
    blocks: [
      legalFacts("What the forms ask for", [
        ["Name", "So the shop knows who to reply to."],
        ["Phone number", "So the shop can call or message you back."],
        ["City", "So your message reaches the right outlet."],
        ["Message", "Whatever you choose to write about your project."],
        ["Bill details", "Only if you type them into a form or calculator yourself."],
      ]),
      legalFacts("What the quote form keeps", [
        ["What is stored", "Your name, phone number, chosen outlet, property type, and the bill and message if you filled them in. Your IP address and device are not stored with it."],
        ["Where", "In the website's own storage on Cloudflare, so the outlet can reply even if WhatsApp does not open."],
        ["For how long", "180 days, then it is deleted automatically."],
        ["Who receives it", "The outlet you chose. [confirm with client: who receives quote alerts, and how]"],
        ["WhatsApp", "After you send the form, WhatsApp opens with a message you can read and edit before sending. It holds only what you typed, without your phone number."],
        ["Links and analytics", "The page address and analytics events carry no personal details."],
      ]),
      { type: "prose", heading: "The full policy", paragraphs: [`How this information is kept, who receives it and for how long is not set out here yet. ${PENDING}`, "If you have a question about your details, ask your nearest outlet."] },
    ],
    related: [{ label: "Terms", href: "/terms/" }, { label: "Contact us", href: "/contact-us/" }],
  }),
];

/** What the fact sheet says SolarLink does with each brand. */
const SELLS: Record<string, string> = {
  Growatt: "SolarLink sells Growatt inverters and is a Growatt Platinum Partner 2026.",
  Fronus: "SolarLink sells Fronus inverters and is an authorised distributor for Fronus.",
  Longi: "SolarLink sells LONGi solar panels.",
  "Canadian Solar": "SolarLink sells Canadian Solar panels.",
};

const brands: [string, string, string, string, keyof typeof pics, string, string, string[], [string, string][]][] = [
  ["/products/inverters/growatt/", "Growatt", "Growatt Inverter Price in Pakistan", "inverter", "inverter",
    "Growatt is an inverter brand. This page explains how to compare its inverters with others.",
    "Compare any inverter on the same few points before you ask for a price.",
    ["Type: on-grid, hybrid or off-grid", "Power rating in kW, and single or three phase", "Warranty terms, in writing", "Whether the inverter can connect to a monitoring app"],
    [["Is a Growatt inverter in stock?", "Availability changes, so the shop confirms it. Ask your nearest outlet."]]],
  ["/products/inverters/fronus/", "Fronus", "Fronus Inverter Price in Pakistan", "inverter", "inverter",
    "Fronus is an inverter brand. This page explains how to compare its inverters with others.",
    "Compare any inverter on the same few points before you ask for a price.",
    ["Type: on-grid, hybrid or off-grid", "Power rating in kW, and single or three phase", "Warranty terms, in writing", "Whether the inverter can connect to a monitoring app"],
    [["Is a Fronus inverter in stock?", "Availability changes, so the shop confirms it. Ask your nearest outlet."]]],
  ["/products/solar-panels/longi/", "Longi", "Longi Solar Panel Price in Pakistan", "panel", "panel",
    "Longi is a solar panel brand. This page explains how to compare its panels with others.",
    "Compare any panel on the same few points before you ask for a price.",
    ["Rating in watts per panel", "Panel type and physical size", "Warranty terms for the panel and its output, in writing", "How many fit on your roof"],
    [["Are Longi panels in stock?", "Availability changes, so the shop confirms it. Ask your nearest outlet."]]],
  ["/products/solar-panels/canadian-solar/", "Canadian Solar", "Canadian Solar Panel Price in Pakistan", "panel", "panel",
    "Canadian Solar is a solar panel brand. This page explains how to compare its panels with others.",
    "Compare any panel on the same few points before you ask for a price.",
    ["Rating in watts per panel", "Panel type and physical size", "Warranty terms for the panel and its output, in writing", "How many fit on your roof"],
    [["Are Canadian Solar panels in stock?", "Availability changes, so the shop confirms it. Ask your nearest outlet."]]],
];

export const brandDocs: PageDoc[] = brands.map(([path, name, title, , pic, lead, intro, facts, q]) => {
  const isInverter = path.includes("/inverters/");
  const doc = make({
    path, kind: "product",
    title: `${title} | SolarLink`,
    description: `How to compare ${name} ${isInverter ? "inverters" : "solar panels"} with other brands, and what to ask the shop. Availability is confirmed by the shop.`,
    h1: `${name} ${isInverter ? "inverters" : "solar panels"}`,
    lead,
    image: pics[pic],
    blocks: [
      { type: "prose", heading: `Comparing ${name}`, paragraphs: [SELLS[name], intro, "Ask for every term in writing, and compare brands on the same points rather than on the name alone."] },
      { type: "facts", heading: "What to look at", items: facts.map((v, i) => ({ label: `Point ${i + 1}`, value: v })) },
      { type: "prose", heading: "Models, availability and price", paragraphs: ["Models, availability and prices are not listed here. Ask your nearest outlet, or send us a message, and the shop will confirm what is available."] },
      { type: "brands", heading: "Brands" },
      faq(`Questions about ${name}`, q),
    ],
    related: [
      { label: isInverter ? "All inverters" : "All solar panels", href: isInverter ? "/products/inverters/" : "/products/solar-panels/" },
      { label: "All products", href: "/products/" },
      { label: "Contact us", href: "/contact-us/" },
    ],
  });
  // scripts/check-content.mjs reads the source line: it clears the claims the fact sheet states.
  return { ...doc, lastmod: "2026-11-30", source: "Client fact sheet, 30 Nov 2026 (what SolarLink sells); the comparison text is general" };
});

/*
  HTML sitemap: lists a page only when it ships, by the same test the build uses (shownList). The home page always
  ships. The lists mirror src/content/pages/index.ts, which cannot be imported from here without a cycle.
  Labels are each page's own h1, so a search phrase (and any claim word in it) never becomes link text.
*/
const lists = { services, systems, products, outlets: outletDocs, projects: projectDocs, guides, articles: [...articles1, ...articles2] };
const shipped = new Map(
  shownList([...Object.values(lists).flat(), ...hubs(lists), ...companyDocs, ...policyDocs, ...brandDocs, ...tools]).map((d) => [d.path, d]),
);

const sections: [string, (p: string) => boolean][] = [
  ["Company", (p) => ["/", "/about-us/", "/contact-us/", "/get-quote/", "/faqs/", "/solar-financing/", "/warranty-and-support/", "/terms/", "/privacy-policy/"].includes(p)],
  ["Services", (p) => p.startsWith("/services/")],
  ["Solar systems", (p) => p.startsWith("/solar-systems/")],
  ["Products", (p) => p.startsWith("/products/")],
  ["Outlets", (p) => p.startsWith("/outlets/")],
  ["Projects and blog", (p) => p.startsWith("/projects/") || p.startsWith("/blog/")],
  ["Guides", (p) => p === "/resources/" || p === "/net-metering-guide/" || p === "/how-solar-works/"],
  ["Tools", (p) => p.startsWith("/tools/") || p === "/solar-calculator/"],
];

const sitemapBlocks: PageBlock[] = sections
  .map(([heading, match]) => ({
    type: "links" as const,
    heading,
    items: routes
      .filter((r) => match(r.path))
      .flatMap((r) => {
        if (r.path === "/") return [{ label: "Home", text: "The SolarLink home page", href: r.path }];
        const d = shipped.get(r.path);
        return d ? [{ label: d.h1, text: d.description, href: d.path }] : [];
      }),
  }))
  .filter((b) => b.items.length > 0);

export const legalDocs: PageDoc[] = [
  ...policyDocs,
  make({
    path: "/sitemap/", kind: "legal",
    title: "SolarLink Sitemap | SolarLink",
    description: "Every page on the SolarLink website in one list, grouped by section.",
    h1: "Sitemap",
    lead: "Every page on the website, grouped by section.",
    blocks: sitemapBlocks,
    related: [{ label: "Home", href: "/" }, { label: "Contact us", href: "/contact-us/" }],
  }),
];
