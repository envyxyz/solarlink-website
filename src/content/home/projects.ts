/*
  Homepage section 7, Projects (docs/COPY-HOME.md). The facts come from live project pages that call parts of
  themselves placeholders, so each project is unconfirmed and a production build leaves the section out.
  No photos yet: the old site's watermarked photos were tried and dropped (Ameer, 18 Nov 2026), so every card shows an
  empty well until the client sends the originals.
  Links are the final project URLs.
*/
const WEB = "Website says (live projects_*.html pages, which call parts of themselves placeholders). Unconfirmed";

export type ProjectItem = {
  slug: string;
  place: string;
  city: string;
  /** The caption line, city and type. */
  line: string;
  /** System size as the figure, and the connection type beside it. */
  kw: string;
  mode: string;
  alt: string;
  href: string;
  /** None yet: the card shows an empty well until the client sends the real photos. */
  image?: { src: string; width: number; height: number };
  confirmed: boolean;
  source: string;
};

export const projectsSection = {
  title: "Built, connected, running.",
  lead: "Real systems from our Lahore and Sargodha work.",
  see: "See the project",
  all: "See all projects",
  allHref: "/projects/",
  items: [
    {
      slug: "company-bagh-sargodha-10kw-farm",
      place: "Near Company Bagh",
      city: "Sargodha",
      line: "Sargodha, Farm",
      kw: "10 kW",
      mode: "On-grid",
      alt: "Miniature model of a farm with solar panels beside a tubewell and a water channel",
      href: "/projects/company-bagh-sargodha-10kw-farm/",
      image: { src: "/images/proj-company-bagh-sargodha-10kw-farm-1376.webp", width: 1376, height: 768 },
      confirmed: false,
      source: WEB,
    },
    {
      slug: "gulberg-iii-lahore-20kw-commercial",
      place: "Gulberg III",
      city: "Lahore",
      line: "Lahore, Commercial",
      kw: "20 kW",
      mode: "On-grid",
      alt: "Miniature model of a commercial building with rows of solar panels on its roof",
      href: "/projects/gulberg-iii-lahore-20kw-commercial/",
      image: { src: "/images/proj-gulberg-iii-lahore-20kw-commercial-1376.webp", width: 1376, height: 768 },
      confirmed: false,
      source: WEB,
    },
    {
      slug: "dha-phase-5-lahore-15kw",
      place: "DHA Phase 5",
      city: "Lahore",
      line: "Lahore, Home",
      kw: "15 kW",
      mode: "On-grid",
      alt: "Miniature model of a large house with solar panels on its roof",
      href: "/projects/dha-phase-5-lahore-15kw/",
      image: { src: "/images/proj-dha-phase-5-lahore-15kw-1376.webp", width: 1376, height: 768 },
      confirmed: false,
      source: WEB,
    },
  ] as ProjectItem[],
};
