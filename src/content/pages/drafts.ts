/* Unconfirmed placeholder docs. Loaded only outside production (see index.ts), so none of it reaches the live build. */
import { companyDocs } from "./docs/company";
import { brandDocs, legalDocs } from "./docs/extra";
import { guides } from "./docs/reading";
import { articles1 } from "./docs/blog-1";
import { articles2 } from "./docs/blog-2";

const articles = [...articles1, ...articles2];
import { hubs } from "./docs/hubs";
import { outletDocs, projectDocs } from "./docs/places";
import { products } from "./docs/products";
import { services } from "./docs/services";
import { systems } from "./docs/systems";
import { tools } from "./docs/tools";
import type { PageDoc } from "./types";

const lists = { services, systems, products, outlets: outletDocs, projects: projectDocs, guides, articles };

export const draftDocs: PageDoc[] = [...Object.values(lists).flat(), ...hubs(lists), ...companyDocs.filter((x) => x.path !== "/faqs/"), ...legalDocs, ...brandDocs, ...tools];

