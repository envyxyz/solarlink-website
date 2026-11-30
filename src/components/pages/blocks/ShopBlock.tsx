import type { CSSProperties } from "react";
import { awaiting, shopSection } from "@/content";
import type { PageBlock } from "@/content/pages";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { ProductCard } from "@/components/ui/ProductCard";
import { Stage } from "@/components/ui/Stage";
import { hasUnconfirmed, shownList } from "@/lib/facts";

/** A night stage for one shop category: the link to its online-store collection, under a scroll-snap row of samples that production leaves out. */
export function ShopBlock({ block }: { block: Extract<PageBlock, { type: "shop" }> }) {
  const category = shopSection.categories.find((c) => c.slug === block.category);
  if (!category) return null;
  const products = shownList(category.products);
  return (
    <Stage variant="night" className="flex flex-col gap-8 p-6 sm:p-10 lg:gap-10 lg:p-14">
      <div data-reveal="" className="flex flex-col items-start gap-6">
        {hasUnconfirmed(products) && <Chip>{awaiting}</Chip>}
        <h2 className="max-w-heading text-h2">{block.heading}</h2>
        {block.lead && <p className="max-w-lead-wide text-lead text-tone-ink-2">{block.lead}</p>}
      </div>
      {products.length > 0 && (
        <ul className="-mx-6 scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:-mx-10 sm:px-10 lg:-mx-14 lg:px-14">
          {products.map((p, i) => (
            <li key={p.slug} data-reveal="" style={{ "--i": i } as CSSProperties} className="w-64 shrink-0 snap-start sm:w-80">
              <ProductCard product={p} category={category} />
            </li>
          ))}
        </ul>
      )}
      <div className="self-start">
        <Button variant="text" href={shopSection.collectionBase + category.slug}>
          {category.storeLabel}
        </Button>
      </div>
    </Stage>
  );
}
