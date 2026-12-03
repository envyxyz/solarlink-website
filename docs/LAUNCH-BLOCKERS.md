# Launch blockers: new site live by Mon 7 Dec 2026

Written 30 Nov 2026 from source and docs; no build or server was run.

- **A production build ships only `/`.** Every inner doc is `confirmed: false`, and `next.config.ts` leaves out the inner route until one is true.
- **Do not move the domain yet.** `public/_redirects` points old URLs at pages that production does not build (`docs/SEO-MIGRATION.md`).
- **No products or prices are needed on this website.** They go in a separate Shopify store, `store.solarlink.com.pk`.
- Done on 30 Nov: outlet phones, WhatsApp numbers, hours, Lahore postcode 54000, contact Abdul Ghaffar. Ameer has Cloudflare and DNS access.
- Answered 3 Dec: Islamabad and Sargodha hours, Islamabad service area (question 6, area lists still open), warranty and maintenance (8), instalments (10: none offered directly), quote recipients (12: 0321-8425777, 0325-8425777, info@solarlink.com.pk).

## (a) Client must answer or send (paste as written)
"Unlocks" counts unconfirmed values, entries or `[confirm with client]` marks, plus pages waiting on the answer. An answer does not publish a page by itself: its doc still needs review and `confirmed: true`.

| # | Question | Unlocks |
|---|---|---|
| 1 | Are these jobs yours: Bahria Town Lahore 10 kW; Bahria Town Islamabad 10 kW; Company Bagh 10 kW farm; Company Bagh 4.5 kW; DHA Phase 5 15 kW; Gulberg III 20 kW; Johar Town 4.5 kW; Model Town 6 kW; PWD Rawalpindi 12 kW; I-14 8 kW? For each, send real photos (original files), equipment list, date, any real before/after bills, and the owner's permission to show it. Do you have another real job of 3, 5, 10, 15 or 20 kW? | 10 project drafts + 3 home cards (13); projects hub; examples for 5 size pages |
| 2 | May we publish the reviews from Mian Amir Farooq, Anas Razzaq and M. Usman? Please send each one's date and outlet. What is your Google rating and review count today, and what is the Lahore Google reviews link? | 7 (3 reviews, rating, count, date, link) |
| 3 | Please send the Google Maps link for each of the three shops. Are the postcodes Islamabad 44000 and Sargodha 40100? | 8 (3 pins, 3 links, 2 postcodes) |
| 4 | Please send the link to each of your real Facebook, Instagram, LinkedIn, Pinterest, TikTok and YouTube pages, and tell us which ones you don't have. | 6 |
| 5 | What is your registered business name and NTN, what year did you start and how did the company begin? How many projects and kW have you installed, and how big is your team? Please send team names and photos. | 7 (name, NTN, year, team size, 3 home numbers); About |
| 6 | Which areas does each shop cover (please correct our lists)? Do you take jobs around Rawalpindi? | 4 (3 area lists, 1 answer); 3 outlet pages |
| 7 | Do you install solar for farms and tubewells? Which shops handle it? | 2 (service, home card); farm page |
| 8 | Answered 3 Dec: work 60 to 180 days; lithium-ion batteries at least 5 years, some up to 10; maintenance and washing plans. Still open: structure warranty and the claim process. | warranty page review |
| 9 | What do you charge for filing net metering? Which electricity company serves your Sargodha customers, FESCO or GEPCO? | 1 mark + the company named across Sargodha copy |
| 10 | Answered 3 Dec: no instalment plans offered directly. | none (the title is (b) 5) |
| 11 | Are your site survey and quotation free? | "free" wording on home, buttons, tools, WhatsApp texts, quote title |
| 12 | Answered 3 Dec: quote requests go to 0321-8425777, 0325-8425777 and info@solarlink.com.pk. The site sends no email yet: leads are stored and WhatsApp opens. Decide how email and the second number get them. | lead alerts |
| 13 | What may we do with website visitors' details: who can see them and how long may we keep them (we propose 180 days)? Please send any terms you want on the website. | Privacy, Terms |
| 14 | Which of Canadian Solar, Growatt, Fronus, LONGi, Huawei and GoodWe do you sell? Are you an appointed dealer for any? Please send proof. (Brand names only, no products or prices.) | 6 (brand strip; 4 brand pages are next stage) |
| 15 | What electricity rate, daily sun hours, system efficiency and panel wattage should our calculator use, and what are your sizing rules? | 4 estimates (already shown as estimates: not blocking); calculator approval |

## (b) Ameer must decide
1. **7 Dec scope.** Recommend publishing every page that an old URL redirects to before the domain moves; otherwise keep the old site live. No page may be thinner than live (over 30% fails).
2. **Does "live with real products" include the Shopify store on 7 Dec?** Recommend treating it as a separate track so it cannot delay the site.
3. **Website product pages.** Recommend keeping `/products/` and its 4 category pages as guides (live URLs), hiding sample cards and linking to the store once it opens. Approve dropping the "brands, models, price policy, component list" needs in `src/routes.ts`, including on the size pages.
4. **Unproven projects.** Recommend omitting them and sending their URLs to `/projects/` with a 301.
5. **Titles with unconfirmed claim words** (Free, Installments, Trusted, Savings). `check:content` bans "installments", so the financing page needs another title even for labels.
6. **Leads:** alert method and who views them; keep KV or use D1; 180 days; Turnstile or not.
7. **Review:** who approves blog and legal text, and who reads the NEPRA clauses (the check so far was AI-run: `docs/research/agy-2026-11-23/net-billing-verified.json`). Can labelled stand-in images ship?
8. **Performance:** accept the 500 ms delayed script load (`scripts/post-export.mjs`) and any remaining budget miss.
9. **Release:** work is on `next-main`; `CLAUDE.md` names `main`. Choose the branch and GitHub account. Production deploy needs your approval.

## (c) Access and accounts
| Account | Still needed |
|---|---|
| Cloudflare (access held) | Create KV namespace; check rate-limit binding, Redirect Rules, bot settings, deploy login or scoped token |
| DNS for solarlink.com.pk (access held) | Record MX and other email records before cutover; keep a rollback to the current host; add the `store` record for Shopify |
| Search Console (and Bing) | Owner access, 16-month export before cutover, sitemap submit after |
| GA4 | Confirm the client owns `G-50GMQWKL7R` and get access. Analytics stays off until `ga4Id` is confirmed |
| Google Business Profile | Owner or manager access to 3 shop profiles; sort out any Rawalpindi profile; supplies maps and review links |
| Shopify (store track only) | Store owner account and plan; products, prices and payment setup belong there |

## (d) Technical work left
**Content**
- [ ] Commit or review the uncommitted change in `src/content.ts` (it was modified at the start of this session).
- [ ] Enter answers with sources in `src/content.ts` and `src/content/home/{projects,reviews,services}.ts`.
- [ ] Remove draft text and `[confirm with client]` marks before confirming: `src/content/pages/docs/{places,services,blog-1,extra,company,hubs}.ts`. `shared.ts` defaults docs to `confirmed: false`.
- [ ] Verify figures in `src/data/tariffs.ts` (no slabs; 10 pending values) or ship bill and net-billing tools in their "awaiting data" state only if Ameer accepts it (check that state passes the production content check). Check DISCO list (MEPCO listed, FESCO missing). Minimum charges and duties lack a primary source.
- [ ] Read the NEPRA notifications against the copy in `places.ts`, `company.ts`, `reading.ts`, blog and service docs.

**Store split**
- [ ] `src/content/home/shop.ts`, `src/components/home/ShopPreview.tsx`, `ui/ProductCard.tsx`, `pages/blocks/ShopBlock.tsx` (under `src/components/`): drop sample cards (and the UPS image need); add the store link only when the store is live. Check `src/content/nav.ts` labels.
- [ ] Rewrite product-stock wording in `docs/{products,hubs,places}.ts` under `src/content/pages/`; update `docs/PRD.md` and `src/routes.ts` `needs`. Also clear the resolved `/contact-us/` need.

**SEO**
- [ ] `src/content/pages/docs/extra.ts`: make the HTML sitemap list only published pages, without banned labels.
- [ ] `public/_redirects` (follow `docs/SEO-MIGRATION.md`): 10 blog `.html` URLs point to `/blog/`; repoint to each post once published. Send omitted projects to `/projects/`.
- [ ] Add the one-hop www/http to apex rule in Cloudflare; test slash and `.html` hops.
- [ ] `scripts/seo/` lacks `snapshot.mjs`, `diff.mjs`, `hops.mjs`. Add them, take a fresh pre-launch snapshot into `docs/qa/`, and finish the old image URL and backlink inventory.
- [ ] Check titles against `docs/KEYWORD-MAP.md`; rerun `scripts/seo/{meta-check,redirects-check}.mjs`.
- [ ] Remove Rawalpindi and stale outlet status from `docs/GBP.md`, `docs/CITATIONS.md`, `docs/PRD.md`.

**Quote flow** (confirm the `/get-quote/` doc so it ships)
- [ ] `wrangler.jsonc`: real KV ID (still a placeholder), check rate-limit namespace, keep `SHOW_UNCONFIRMED` at `0`. `worker/` install scripts may need approval.
- [ ] `worker/index.ts`: build lead alert and viewer. A failed KV write returns 200 with `stored: false`, so alert on it.
- [ ] Security review of `worker/{index,schema}.ts`, `src/lib/quote.ts` and `src/components/quote/QuoteForm.tsx` (direct WhatsApp fallback skips storage; limiter is skipped if unbound). See `docs/qa/agy/worker-security.md`.

**Quality and release**
- [ ] Images: project photos; replace the shared business/industry stand-in and old renders where possible (`design/img/`). `design/img/hero.jpg` was untracked on 23 Nov but is imported by `src/app/dev/kit/Kit.tsx`: check it.
- [ ] Performance (`docs/qa/2026-11-23-perf.md`): last logged home LCP 2.05 s (budget 2.0), TBT 360 ms, score 90 (target 95+). Remeasure after the 30 Nov commits and on Cloudflare.
- [ ] Rerun Playwright and axe on confirmed pages (`docs/qa/2026-11-23-tests.md`). Fix the 390 px clipped Units toggle on `/get-quote/`; track raw phone links (`call_click`).
- [ ] pnpm is broken: run with node in `package.json` order (pre-checks, Next build, `post-export.mjs`, `check-content.mjs --post`), then claims, JS, lint, typecheck, Lighthouse.
- [ ] After approval: deploy with `node worker/node_modules/wrangler/bin/wrangler.js deploy`; test a real lead, headers, redirects, schema and sitemap.

Not 7 Dec blockers (next stage): warranty page, 4 brand pages, tubewell calculator. Check that no launch link or redirect depends on them.
