import { notFound } from "next/navigation";
import { InnerPage } from "@/components/site/InnerPage";
import { SiteFrame } from "@/components/site/SiteFrame";
import { pageDocs, type PageDoc } from "@/content/pages";
import { shownList } from "@/lib/facts";
import { metadataFor } from "@/lib/seo";
import { routeByPath } from "@/routes";

// Every inner page is one PageDoc. Only docs a production build may show (confirmed) get a static page; anything else
// is a 404, never a stub. Docs are added in src/content/pages as each page's phase runs.
export const dynamicParams = false;

const pathOf = (slug: string[]) => `/${slug.join("/")}/`;
const find = (slug: string[]): PageDoc | undefined => shownList(pageDocs).find((d) => d.path === pathOf(slug));

export function generateStaticParams() {
  return shownList(pageDocs).map((d) => ({ slug: d.path.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const doc = find((await params).slug);
  if (!doc) return {};
  const entry = { path: doc.path, title: doc.title, description: doc.description, h1: doc.h1, lastmod: doc.lastmod, indexable: routeByPath.get(doc.path)?.index !== false };
  return metadataFor(entry, { article: doc.kind === "guide" || doc.kind === "article" });
}

export default async function InnerRoute({ params }: { params: Promise<{ slug: string[] }> }) {
  const doc = find((await params).slug);
  if (!doc) notFound();
  // The calculator is a draft page: its client bundle (all of src/content.ts) must not ship in production.
  if (doc.layout === "calculator" && (process.env.NODE_ENV !== "production" || process.env.SOLARLINK_PREVIEW)) {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { CalculatorPage } = require("@/components/pages/CalculatorPage") as typeof import("@/components/pages/CalculatorPage");
    return <CalculatorPage doc={doc} />;
  }
  return (
    <SiteFrame>
      <InnerPage doc={doc} />
    </SiteFrame>
  );
}
