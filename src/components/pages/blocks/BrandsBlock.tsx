import { brands } from "@/content";
import type { PageBlock } from "@/content/pages";
import { BrandRows } from "@/components/ui/BrandRows";
import { shownList } from "@/lib/facts";

/** The brand belts with their own heading. Brands are unconfirmed, so production renders nothing. */
export function BrandsBlock({ block }: { block: Extract<PageBlock, { type: "brands" }> }) {
  if (!shownList(brands).length) return null;
  return (
    <section className="page-width flex flex-col gap-6">
      <h2 data-reveal="" className="text-h3">
        {block.heading}
      </h2>
      <BrandRows />
    </section>
  );
}
