import { belt, brands } from "@/content";
import { BrandRows } from "@/components/ui/BrandRows";
import { shownList } from "@/lib/facts";

/** Equipment brands under the hero. Left out while the brand list is unconfirmed. */
export function BrandBelt() {
  if (!shownList(brands).length) return null;
  return (
    <section aria-label={belt.aria} className="page-width mb-section mt-10 lg:mt-16">
      <BrandRows />
    </section>
  );
}
