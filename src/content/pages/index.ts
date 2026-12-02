/*
  Every inner page that has written content. Each doc carries its own `confirmed` flag. Production ships only the
  published docs listed here; the placeholder docs live in ./drafts and are loaded in dev and preview builds only, so
  their wording and unconfirmed facts never reach the live bundle (docs/PHASES.md). `pageDocs` feeds the catch-all
  route, the sitemap and the breadcrumbs. next.config.ts inlines SOLARLINK_PREVIEW so the dead branch is dropped.
*/
import { routeByPath } from "@/routes";
import { faqsDoc } from "./docs/faqs";
import type { PageDoc } from "./types";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const drafts: PageDoc[] = process.env.NODE_ENV !== "production" || process.env.SOLARLINK_PREVIEW ? (require("./drafts") as typeof import("./drafts")).draftDocs : [];

export const pageDocs: PageDoc[] = [faqsDoc, ...drafts];

/** A doc whose path is not a planned route is a mistake: fail the build rather than ship an unplanned URL. */
for (const d of pageDocs) if (!routeByPath.has(d.path)) throw new Error(`${d.path} is not in src/routes.ts`);
export type { PageDoc, PageBlock, PageKind, PageImage } from "./types";
