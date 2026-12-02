/*
  Homepage section 6, Shop preview, and the shop block on each /products/* page. Products are sold on the separate
  online store (Ameer, 30 Nov 2026), so the website lists no products, prices or stock: each category is a panel
  with its image, one plain line and a link to its collection in the store. The UPS category has no render yet.
*/
import { STORE_URL } from "../nav.ts";

export type ShopCategory = {
  slug: string;
  label: string;
  /** The link to this category's collection in the online store. */
  storeLabel: string;
  /** One plain line under the category name. */
  line: string;
  alt: string;
  imagePending: boolean;
  image?: { src: string; width: number; height: number };
};

const categories: ShopCategory[] = [
  {
    slug: "panels",
    storeLabel: "Shop solar panels online",
    label: "Solar panels",
    line: "Panels for homes, shops and factories.",
    alt: "A solar panel, front view",
    imagePending: false,
    image: { src: "/images/product-panel-640.webp", width: 640, height: 640 },
  },
  {
    slug: "inverters",
    storeLabel: "Shop inverters online",
    label: "Inverters",
    line: "On-grid, hybrid and PV inverters.",
    alt: "A solar inverter on a wall",
    imagePending: false,
    image: { src: "/images/product-inverter-640.webp", width: 640, height: 640 },
  },
  {
    slug: "batteries",
    storeLabel: "Shop batteries online",
    label: "Batteries",
    line: "Lithium-ion batteries for backup.",
    alt: "A lithium battery unit",
    imagePending: false,
    image: { src: "/images/product-battery-640.webp", width: 640, height: 640 },
  },
  {
    slug: "ups",
    storeLabel: "Shop UPS and backup online",
    label: "UPS and backup",
    line: "Home UPS and backup units.",
    alt: "A home UPS unit",
    imagePending: false,
    image: { src: "/images/product-ups-640.webp", width: 640, height: 640 },
  },
];

export const shopSection = {
  id: "shop",
  title: "Shop panels, inverters and batteries online.",
  lead: "Our products are sold on the SolarLink online store. Pick a category to see what is on offer.",
  all: "Shop online",
  allHref: STORE_URL,
  /** A category's collection page is this plus its slug. */
  collectionBase: `${STORE_URL}/collections/`,
  categories,
};
