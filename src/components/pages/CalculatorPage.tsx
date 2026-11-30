import { JsonLd } from "@/components/JsonLd";
import { CalculatorIsland } from "@/components/calculator/CalculatorIsland";
import { Nav } from "@/components/site/Nav";
import type { PageDoc } from "@/content/pages";
import { breadcrumbLd, docLd } from "@/lib/jsonld";
import { trailFor } from "./PageHero";

/** The app layout: the fixed header bar and the calculator, nothing else. The h1 is for screen readers and search engines. */
export function CalculatorPage({ doc }: { doc: PageDoc }) {
  return (
    <>
      <Nav variant="bar" />
      <main id="main" className="pt-bar">
        <h1 className="sr-only">{doc.h1}</h1>
        <CalculatorIsland />
        <JsonLd data={[docLd(doc), breadcrumbLd(trailFor(doc))]} />
      </main>
    </>
  );
}
