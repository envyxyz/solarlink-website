import { PackageSearch } from "lucide-react";
import { shopSection as shop, ui } from "@/content";
import type { ShopCategory } from "@/content";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardImage } from "@/components/ui/Card";
import { icon } from "@/components/ui/icons";
import { Stage } from "@/components/ui/Stage";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { cn } from "@/lib/cn";

const { card } = shop;

/** Category links in one row, used above the tiles. Each is a 44px target to the category's store collection. */
export function ShopNav({ className }: { className?: string }) {
  return (
    <nav aria-label={card.navLabel} className={className}>
      <ul className="flex flex-wrap gap-2">
        {shop.categories.map((c) => (
          <li key={c.slug}>
            <Button variant="quiet" href={shop.collectionBase + c.slug}>
              {c.label}
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * One shop category: image tile (a calm "Quote on request" well while the render is pending), name, one line, a
 * price and availability row (the site holds no prices, so it says to ask), the store link and a WhatsApp ask.
 */
export function CategoryCard({ category }: { category: ShopCategory }) {
  const pending = category.imagePending;
  return (
    <Card className="flex h-full flex-col">
      {pending ? (
        <div className="flex aspect-square flex-col items-center justify-center gap-3 rounded-tile bg-tone-sunken p-6 text-center">
          <PackageSearch
            {...icon}
            size={24}
            aria-hidden="true"
            className="text-tone-ink-2"
          />
          <p className="text-title">{card.pendingTitle}</p>
          <p className="text-small text-tone-ink-2">{card.pendingLine}</p>
        </div>
      ) : (
        <CardImage
          alt={category.alt}
          {...category.image}
          className="aspect-square"
        />
      )}
      <CardBody className="flex-1 gap-2 p-4">
        <h3 className="text-title">{category.label}</h3>
        <p className="text-small text-tone-ink-2">{category.line}</p>
        <dl className="mt-2 flex flex-col gap-1 text-small">
          {[
            [card.priceLabel, pending ? card.pendingTitle : ui.price.ask],
            [card.soldLabel, card.sold],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4">
              <dt className="text-tone-ink-2">{label}</dt>
              <dd className="tabular text-right">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="@container mt-auto pt-4">
          <div className="grid grid-cols-1 items-stretch gap-2 @2xs:grid-cols-2">
            <Button variant="dark" href={shop.collectionBase + category.slug}>
              {category.storeLabel}
            </Button>
            <WhatsAppButton
              variant="quiet"
              place="card"
              message={category.askText}
            >
              {card.askLabel}
            </WhatsAppButton>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

/** A night stage: heading and lead, the category nav, then one panel per category linking to the online store. */
export function ShopPreview() {
  return (
    <div id={shop.id} className="mb-section">
      <Stage
        variant="night"
        className="flex flex-col gap-8 p-4 sm:p-10 lg:gap-10 lg:p-14"
      >
        <div data-reveal="" className="flex flex-col items-start gap-6">
          <h2 className="max-w-heading text-h2">{shop.title}</h2>
          <p className="max-w-lead-wide text-lead text-tone-ink-2">
            {shop.lead}
          </p>
        </div>
        <ShopNav />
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
