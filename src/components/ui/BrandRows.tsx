import { belt, brands, type Brand } from "@/content";
import { Marquee } from "@/components/ui/Marquee";
import { shownList } from "@/lib/facts";

/**
 * The brands as two logo belts, inverters then panels. A logo rests grey and faint and takes its colour on hover.
 * A brand with no logo file keeps its name in type. Production renders nothing while the brands are unconfirmed.
 */
export function BrandRows() {
  const list = shownList(brands);
  if (!list.length) return null;
  return (
    <div className="flex flex-col gap-4">
      {belt.groups.map((group) => {
        const row = list.filter((b) => b.group === group.id);
        if (!row.length) return null;
        return (
          <div key={group.id} role="group" aria-label={group.label} className="flex flex-col gap-1">
            <p aria-hidden="true" className="text-center text-caption text-ink-2">
              {group.label}
            </p>
            <Marquee variant="logo" className="py-2">
              {row.map((b) => (
                <BrandMark key={b.name} brand={b} />
              ))}
            </Marquee>
          </div>
        );
      })}
    </div>
  );
}

function BrandMark({ brand: { name, logo, wdth, weight } }: { brand: Brand }) {
  return (
    <span className="flex h-10 w-36 items-center justify-center">
      {logo ? (
        <picture className="contents">
          {logo.dark && <source media="(prefers-color-scheme: dark)" srcSet={logo.dark} />}
          {/* Eager: a lazy image inside a moving belt arrives late and pops in. */}
          <img src={logo.src} width={logo.width} height={logo.height} alt={name} decoding="async" fetchPriority="low" draggable={false} className="brand-logo" />
        </picture>
      ) : (
        <span className="dur-fast whitespace-nowrap text-title text-ink-2 transition-colors hover:text-ink" style={{ fontVariationSettings: `"wdth" ${wdth}`, fontWeight: weight }}>
          {name}
        </span>
      )}
    </span>
  );
}
