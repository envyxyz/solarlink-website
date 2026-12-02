# SEO, tags and performance pass (2 Dec 2026)

## Already in place (read, not changed)
- `metadataFor()` in `src/lib/seo.ts`: title, description, canonical, Open Graph, Twitter card with the default og image; noindex only on preview builds and the 404.
- `src/lib/jsonld.ts`: Organization, WebSite, outlet LocalBusiness, BreadcrumbList, FAQPage, Service, Article. No ratings or reviews.
- `sitemap.ts`, `robots.ts`, `llms.txt/route.ts` generated from confirmed routes.
- Fonts: Mona Sans `display: swap` with Next's size-adjusted fallback. CSP already allows googletagmanager.com.

## Added
- Tag slots in `layout.tsx` (all optional, nothing renders when unset, scripts inject after first interaction, no deps):
  - `NEXT_PUBLIC_GA_ID` (falls back to `NEXT_PUBLIC_GA4_ID`, then the content fact)
  - `NEXT_PUBLIC_GTM_ID` (GTM container, loaded in `src/lib/analytics.ts`)
  - `NEXT_PUBLIC_GSC_TOKEN` (Search Console verification meta)
  - Documented in `.env.example`.
- `theme-color` (light and dark) in the viewport export; `src/app/manifest.ts` (web app manifest). Values in `pwa` in `src/content.ts` (they mirror `--surface` and `--night`).

## Not run (open)
The sandbox refused `SOLARLINK_PREVIEW=1 pnpm build`, so `check:meta`, `check:redirects`, `check:claims`, `check:js` (needs `out/`) were not run. Run them after a build:
`SOLARLINK_PREVIEW=1 pnpm build && pnpm check:meta && pnpm check:redirects && pnpm check:claims && pnpm check:js`
- `pnpm typecheck` fails only on a missing `design/img/hero.jpg` import in `src/app/dev/kit/Kit.tsx` (file absent in this worktree, dev-only, not from this change).
- `pnpm lint` reported two pre-existing-looking issues in `index.ts`; the two raw-hex hits from this change are suppressed with a stated reason. Re-run to confirm.
- Product/ItemList schema on the shop not touched (shop files are another job's).
- If GTM is used, add `https://www.google-analytics.com` to `img-src` in `public/_headers`.
