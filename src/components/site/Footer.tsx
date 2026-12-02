import Link from "next/link";
import { business, footer } from "@/content";
import { external } from "@/lib/external";
import { show } from "@/lib/facts";
import { fill } from "@/lib/sizing";

const linkClass = "focus-ring dur-fast rounded-pill transition-colors hover:text-lime";

/**
 * Full-bleed night band as the page's footer landmark: square corners, flush with the viewport sides and the page
 * bottom. Its content sits in the page-width column so it lines up with the stages above: shops (address, phone and
 * hours only once the client confirms them), the link columns from docs/COPY-HOME.md section 12, socials once
 * confirmed, the legal line, and a giant faded wordmark (a pseudo-element, so it is not text for assistive tech)
 * sized from that column; its padding keeps the glyph overhang inside the band, so the wordmark is whole.
 */
export function Footer() {
  const name = show(business.name) as string;
  const socials = business.socials.map((s) => show(s)).filter((s) => s !== null);
  const legalName = show(business.legalName);
  const ntn = show(business.ntn);
  const legalLine = legalName && ntn ? fill(footer.legalLine, { brand: name, legal: legalName, ntn }) : footer.copyright;
  return (
    <footer className="night relative isolate overflow-hidden flex flex-col bg-night pt-10 md:h-svh md:pt-6">
      <div className="page-width @container flex min-h-0 flex-1 flex-col">
        <div className="shrink-0">
          <div className={`mt-10 grid grid-cols-2 gap-10 border-t border-night-line pt-10 md:mt-8 md:gap-6 md:pt-8 ${socials.length ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
            {footer.columns.map((col) => (
              <nav key={col.title} aria-labelledby={`footer-${col.title}`}>
                <h2 id={`footer-${col.title}`} className="text-title">
                  {col.title}
                </h2>
                <ul className="mt-4 flex flex-col text-small text-night-ink-2 md:mt-1">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} {...external(l.href)} className={`${linkClass} inline-flex min-h-control items-center`}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            {socials.length > 0 && (
              <div>
                <h2 className="text-title">{footer.socialsTitle}</h2>
                <ul className="mt-4 flex flex-col text-small text-night-ink-2 md:mt-1">
                  {socials.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} rel="noopener noreferrer" className={`${linkClass} inline-flex min-h-control items-center`}>
                        {s.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-night-line pt-6 md:mt-2 md:pt-2 text-caption text-night-ink-2 md:flex-row md:items-center md:justify-between">
            <p>{legalLine}</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {footer.legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`${linkClass} inline-flex min-h-control items-center`}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wordmark-box md:min-h-0 md:flex-1">
          <div aria-hidden data-text={name} className="wordmark pointer-events-none mt-6 pb-6 select-none whitespace-nowrap text-center text-giant text-night-ink/10 md:mt-0 md:pb-0" />
        </div>
      </div>
      <div aria-hidden id="page-end" className="pointer-events-none absolute inset-x-0 bottom-0 h-4" />
    </footer>
  );
}
