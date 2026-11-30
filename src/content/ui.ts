/*
  Interface strings. A separate module with only plain strings, so client components can import it
  without pulling the business facts (which include unconfirmed values) into the browser bundle.
  Re-exported from src/content.ts. Client code imports "@/content/ui"; server code may use "@/content".
*/

export type PriceMode = "show" | "ask" | "hidden";
/** Site-wide price switch. Launch default is ask until the client confirms rates. */
export const priceMode: PriceMode = "ask";

/** Review builds only: marks a block a production build leaves out. A named export outside `ui`, so client code that imports `ui` never bundles it; check-content --post fails if it reaches out/. */
export const awaiting = "Awaiting client";

export const ui = {
  brandAlt: "SolarLink",
  loading: "Loading",
  skipToContent: "Skip to content",
  dash: "–",
  notFound: {
    body: "The link may be old. Start from the home page, or send us a message and we will point you to the right shop.",
    home: "Go to the home page",
  },
  price: { ask: "Ask for today's rate", currency: "Rs" },
  whatsapp: {
    label: "Send on WhatsApp",
    openLabel: "Chat on WhatsApp",
    message: "Assalam o Alaikum SolarLink. I would like a free site survey and quote.",
  },
  accordion: { open: "Open", close: "Close" },
  breadcrumb: { home: "Home", label: "Breadcrumb" },
  page: {
    onThisPage: "On this page", related: "Keep reading",
    quote: "Get a free quote",
    askHeading: "Ask us about this",
    dock: "Quick actions",
    /* Parent crumb by first path segment; guides at the top level sit under Resources. */
    parents: { services: "Services", "solar-systems": "Solar systems", products: "Products", projects: "Projects", outlets: "Outlets", blog: "Blog", resources: "Resources", tools: "Tools" } as Record<string, string>,
  },
  /* Quote form: shown when WhatsApp is reachable but the lead was not stored, or when the Worker refused the send. */
  quoteFlow: {
    notSaved: "We could not save your details on our side. Please send the WhatsApp message so the {city} outlet gets your request.",
    refused: "Too many requests or a check failed. Wait a minute and try again, or call the {city} outlet.",
  },
};
