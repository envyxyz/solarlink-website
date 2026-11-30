import { shopSection } from "@/content";
import type { PageBlock } from "@/content/pages";
import { CategoryCard } from "@/components/home/ShopPreview";
import { Stage } from "@/components/ui/Stage";

/** A night stage for one shop category: heading, lead and the category panel linking to its online-store collection. */
export function ShopBlock({ block }: { block: Extract<PageBlock, { type: "shop" }> }) {
  const category = shopSection.categories.find((c) => c.slug === block.category);
  if (!category) return null;
  return (
    <Stage variant="night" className="flex flex-col gap-8 p-6 sm:p-10 lg:gap-10 lg:p-14">
      <div data-reveal="" className="flex flex-col items-start gap-6">
        <h2 className="max-w-heading text-h2">{block.heading}</h2>
        {block.lead && <p className="max-w-lead-wide text-lead text-tone-ink-2">{block.lead}</p>}
      </div>
      <div className="w-64 sm:w-80">
        <CategoryCard category={category} />
      </div>
    </Stage>
  );
}
