import { shopSection as shop } from "@/content";
import type { ShopCategory } from "@/content";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardImage } from "@/components/ui/Card";
import { Stage } from "@/components/ui/Stage";

/** One shop category: its image, name, one line and the link to its collection in the online store. */
export function CategoryCard({ category }: { category: ShopCategory }) {
  return (
    <Card className="flex h-full flex-col">
      <CardImage alt={category.alt} {...category.image} className="aspect-square" />
      <CardBody className="flex-1 gap-2 p-4">
        <h3 className="text-title">{category.label}</h3>
        <p className="text-small text-tone-ink-2">{category.line}</p>
        <div className="mt-auto pt-4">
          <Button variant="dark" href={shop.collectionBase + category.slug}>
            {category.storeLabel}
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}

/** A night stage: heading and lead, then one panel per category linking to the online store. */
export function ShopPreview() {
  return (
    <div id={shop.id} className="mb-section">
      <Stage variant="night" className="flex flex-col gap-8 p-4 sm:p-10 lg:gap-10 lg:p-14">
        <div data-reveal="" className="flex flex-col items-start gap-6">
          <h2 className="max-w-heading text-h2">{shop.title}</h2>
          <p className="max-w-lead-wide text-lead text-tone-ink-2">{shop.lead}</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shop.categories.map((c) => (
            <li key={c.slug} data-reveal="">
              <CategoryCard category={c} />
            </li>
          ))}
        </ul>
        <div className="self-start">
          <Button variant="text" href={shop.allHref}>
            {shop.all}
          </Button>
        </div>
      </Stage>
    </div>
  );
}
