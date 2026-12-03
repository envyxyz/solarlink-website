import type { CSSProperties } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { images } from "@/content/images";
import { nav } from "@/content/nav";
import { external } from "@/lib/external";
import { ChevronDown } from "lucide-react";
import { icon } from "@/components/ui/icons";
import { MenuButton } from "./NavMenu";
import { NavFade } from "./NavFade";
import { NavShrink } from "./NavShrink";

const PANEL_ID = "nav-panel";
/** Phone sheet order: the main links with their children, then the extras, and the shop last. */
const sheetLinks = [...nav.main.slice(0, -1).flatMap((l) => [l, ...(l.children ?? []).map((c) => ({ ...c, sub: true }))]), ...nav.sheetExtra, ...nav.main.slice(-1)];
const panelLink = "focus-ring flex min-h-control items-center rounded-tile px-4 text-control hover:bg-sunken";
const link = "focus-ring dur-fast inline-flex min-h-control items-center rounded-pill px-2 text-control transition-colors xl:px-4 hover:bg-sunken";

/**
 * Floating glass pill: wordmark, six links, one primary button. After 80px of scroll it springs narrower into an island and the wordmark becomes the S emblem.
 * Under 64rem the links live in a panel the pill grows into (disclosure, not a modal). Server component; MenuButton and NavShrink are the client leaves.
 * `bar` (the calculator page): the same header as a bar fixed across the top of the window; it never becomes an island.
 * Like every page it follows the device theme, so the bar takes the dark logo and emblem too.
 */
export function Nav({ variant = "float" }: { variant?: "float" | "bar" }) {
  const bar = variant === "bar";
  return (
    <header className={bar ? undefined : "nav-fade"}>
      <nav
        data-nav
        aria-label={nav.mainLabel}
        data-variant={variant}
        className={bar ? "glass fixed inset-x-0 top-0 z-50" : "glass nav-width nav-morph data-small:nav-island fixed left-1/2 top-6 z-50 -translate-x-1/2 rounded-nav"}
      >
        <div data-row className={`flex items-center justify-between gap-4 py-2 ${bar ? "px-4 lg:px-6" : "pl-5 pr-2"}`}>
        <div data-fit className="flex flex-1">
          <Link href="/" aria-label={nav.homeLabel} className="group press hit-area relative flex items-center rounded-pill py-2 focus-visible:outline-none">
            <picture className="focus-ring-group block rounded-pill transition-opacity dur-island ease-soft in-data-small:opacity-0">
              <source media="(prefers-color-scheme: dark)" type="image/webp" srcSet="/images/brand/logo-dark.webp" />
              <source media="(prefers-color-scheme: dark)" srcSet="/images/brand/logo-dark.png" />
              <source type="image/webp" srcSet="/images/brand/logo.webp" />
              <img src="/images/brand/logo.png" width={images.logo.width} height={images.logo.height} alt="" draggable={false} className="absolute left-0 top-1/2 h-3.5 w-auto max-w-none -translate-y-1/2 select-none sm:h-5" />
            </picture>
            <picture className="focus-ring-group block rounded-pill opacity-0 transition-opacity dur-island ease-soft in-data-small:opacity-100">
              <source media="(prefers-color-scheme: dark)" type="image/webp" srcSet="/images/brand/emblem-dark.webp" />
              <source media="(prefers-color-scheme: dark)" srcSet="/images/brand/emblem-dark.png" />
              <source type="image/webp" srcSet="/images/brand/emblem.webp" />
              <img src="/images/brand/emblem.png" width={images.emblem.width} height={images.emblem.height} alt="" draggable={false} className="h-7 w-auto select-none" />
            </picture>
          </Link>
        </div>
        <ul className="hidden lg:flex xl:gap-1">
          {nav.main.map((l) => (
            <li key={l.href} className={l.children ? "group/menu relative" : undefined}>
              <Link href={l.href} {...external(l.href)} className={link} aria-haspopup={l.children ? "true" : undefined}>
                {l.label}
                {l.children && <ChevronDown {...icon} aria-hidden="true" className="ml-1 size-4 transition-transform dur-fast group-hover/menu:rotate-180 group-has-focus-visible/menu:rotate-180" />}
              </Link>
              {l.children && (
                <div className="nav-drop">
                  <ul className="flex min-w-56 flex-col rounded-card bg-tone-surface p-2 text-tone-ink shadow-float">
                    {l.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className={panelLink}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
        <div data-fit className="flex flex-1 items-center justify-end gap-2">
          <Button variant="dark" href={nav.quote.href} className="max-sm:hidden">
            {nav.quote.label}
          </Button>
          <MenuButton controls={PANEL_ID} />
        </div>
        </div>
        <div id={PANEL_ID} className="nav-panel lg:hidden">
          <div className="min-h-0 overflow-hidden">
            <ul className="nav-panel-max overflow-y-auto px-2 pb-2">
              {sheetLinks.map((l, i) => (
                <li key={l.href + l.label} className="nav-item flex items-center gap-2" style={{ "--i": i } as CSSProperties}>
                  {i === 0 && (
                    <Button href={nav.quote.href} className="order-2 sm:hidden">
                      {nav.quote.label}
                    </Button>
                  )}
                  <Link href={l.href} {...external(l.href)} className={`${panelLink} min-w-0 flex-1 ${"sub" in l ? "pl-8 text-tone-ink-2" : ""}`}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
      {!bar && <NavShrink />}
      {!bar && <NavFade />}
    </header>
  );
}
