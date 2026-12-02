# Store theme (shop section)

Scope: the shop tiles on the homepage (`ShopPreview`) and on each `/products/*` page (`ShopBlock`). The site has no `/shop` route: products are sold on the online store (`STORE_URL`), so no product list, price or stock lives here.

## What changed (2 Dec 2026)
- `src/content/home/shop.ts`: per-category `askText` (WhatsApp message) and a `card` block (labels, "Quote on request" pending copy).
- `src/components/home/ShopPreview.tsx`:
  - `ShopNav`: one row of 44px category links to the store collections.
  - `CategoryCard`: image tile, name, line, a tabular spec row (Price: "Ask for today's rate" from `ui.price.ask`; Sold: online and in shops), store button, WhatsApp ask (`WhatsAppButton`, Lahore number, falls back to the quote button while the number is unconfirmed).
  - UPS (`imagePending`): a calm "Quote on request" well in place of the image, price row says the same. No "coming soon".
- Tokens only (no new tokens): `bg-tone-sunken`, `text-tone-ink-2`, `rounded-tile`, `tabular`. Dark parity comes from the `Stage night` tone switch. Motion is unchanged (the existing hover zoom, transform only; reduced motion handled by the existing utilities).

## Not done
- A per-product sticky WhatsApp: the page-level `QuoteDock` (quote and Lahore WhatsApp) already follows every inner page, so a second sticky control would duplicate it.
- Breadcrumbs already ship on every inner page via `InnerPage`.

## Checks
`pnpm lint` 0 errors; `pnpm typecheck` only fails on a missing `design/img/hero.jpg` for the dev kit (pre-existing in this worktree); content checks pass. `pnpm build` could not complete in this worktree: Turbopack cannot resolve `next` through the junctioned `node_modules`. Run the build and e2e in the main checkout.
