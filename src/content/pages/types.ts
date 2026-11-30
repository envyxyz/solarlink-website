/*
  Inner page model. One PageDoc per route in src/routes.ts, written in that page's own phase. A doc is flagged like a
  fact: while `confirmed` is false a production build does not generate the page, so no stub ships (CLAUDE.md rule 13).
  Plain strings only, safe for the server; the template is src/components/site/InnerPage.tsx.
*/
import type { RouteKind } from "@/routes";
import type { LinkMode } from "@/content/home/link";

export type PageKind = Extract<RouteKind, "hub" | "company" | "legal" | "service" | "system" | "product" | "outlet" | "project" | "guide" | "article" | "tool">;

export type PageImage = { src: string; width: number; height: number; alt: string };

/** Icon of one steps stage; the lucide component for each key is in blocks/StepsBlock. */
export type StepIcon =
  | "activity" | "agreement" | "battery" | "bill" | "book" | "brush" | "cable" | "calculator" | "calendar" | "chart" | "checklist"
  | "compare" | "delivered" | "design" | "document" | "electricity" | "eye" | "grid" | "handover" | "home" | "id" | "install"
  | "inverter" | "isolate" | "load" | "location" | "message" | "meter" | "panels" | "payment" | "power" | "review" | "safety"
  | "send" | "supply" | "support" | "survey" | "target" | "warning" | "water" | "weather";

/** `whatsapp` turns the value into a link to the default outlet: the prefilled message and the link's accessible name (which includes the value). */
export type Fact = { label: string; value: string; whatsapp?: { message: string; ariaLabel: string } };

export type PageBlock =
  | { type: "prose"; heading?: string; paragraphs: string[] }
  | { type: "facts"; heading: string; items: Fact[] }
  | { type: "steps"; heading: string; items: { title: string; text: string; icon?: StepIcon }[] }
  | { type: "links"; heading?: string; items: { label: string; text: string; href: string; image?: PageImage; backdrop?: PageImage }[] }
  | { type: "gallery"; heading?: string; images: PageImage[] }
  | { type: "faq"; heading: string; items: { id: string; question: string; answer: string }[] }
  /* Richer blocks (18 Nov 2026 night run): each one reuses a home component. */
  /** The energy-flow line diagram (LinkDiagram), opened on this system type. */
  | { type: "diagram"; heading: string; lead?: string; mode: LinkMode }
  /** The home sizing card: bill slider, live system size, WhatsApp/quote action. */
  | { type: "sizing"; heading: string; lead: string }
  /** ProductCards of one shop category (shopSection slug). Samples, so production shows none until confirmed. */
  | { type: "shop"; heading: string; lead?: string; category: string }
  /** ProjectCards from the home projects list. Unconfirmed, so production shows none. */
  | { type: "projects"; heading: string; lead?: string }
  /** The brand belt (Marquee). Brands are unconfirmed, so production shows none. */
  | { type: "brands"; heading: string }
  /** The quote form island (QuoteForm): posts to the Worker, then opens WhatsApp. */
  | { type: "quoteForm"; heading: string; lead: string }
  /** A statement on its own stage: big text, optional render under a glass caption. */
  | { type: "feature"; heading: string; text: string; image?: PageImage; tone?: "night" | "sunken" }
  /** A calculator island (src/components/tools), lazy-loaded. bill and net-billing show an awaiting state until the tariff data is verified. */
  | { type: "tool"; tool: ToolId; heading: string; lead?: string };

/** "calculator" is the immersive solar calculator (src/components/calculator); "solar" is the older SolarTool, kept for other pages. */
export type ToolId = "load" | "battery" | "solar" | "bill" | "net-billing" | "calculator";

export type PageDoc = {
  /** Must exist in src/routes.ts, with its trailing slash. */
  path: string;
  kind: PageKind;
  /** Title tag, with the ranking phrase from docs/KEYWORD-MAP.md. */
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Date the content last changed (YYYY-MM-DD). Feeds the sitemap. */
  lastmod: string;
  image?: PageImage;
  /** Decorative blurred photo behind a text card in hub lists (no real photo yet). */
  backdrop?: PageImage;
  blocks: PageBlock[];
  /** Links to other built pages, by their final URL. */
  related?: { label: string; href: string }[];
  confirmed: boolean;
  source: string;
};
