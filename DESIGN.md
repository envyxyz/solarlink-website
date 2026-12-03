# SolarLink website: design language

Set 16 Nov 2026. This file wins over habit, libraries and references. Every value used in the site comes from the tokens here. If a value is missing, add a token here first.

## Decision card

```
Surface:    marketing site now, online store later (same tokens, same components)
Anchor:     the link. SolarLink is the line that carries power from the sun to the roof,
            through the inverter, into the home and back to the grid. No rival has "link" in its name.
Type:       Mona Sans variable, one family. Width axis does the work: wide for display, normal for text.
Color:      restrained. Warm-white ground, green-black ink, lime as the single accent, used as a fill.
            Light base. One or two dark "night" sections per page.
Shape:      soft. Rounded "stages" for big blocks, soft cards, pill controls.
Depth:      tone step for resting surfaces. Layered shadow and frosted glass only for things that float.
Density:    4px base, generous. Controls 44 and 52px high.
Motion:     springs. Bubbly on small things under the hand, calm on big things. Nothing is scroll-gated.
Signature:  the live sizing hero. Drag the monthly bill, panels pop onto the roof, the system size updates,
            one tap sends it to WhatsApp.
```

## References and what we take from each

| Reference | Take | Leave |
|---|---|---|
| faers.tech | Wide display type over calm CGI renders; the configurator (live summary chips, big selectable tiles); product cards; line diagrams that explain the product | Coloured count badges in the header; scroll-driven video; heavy page weight |
| ubernatural.io | Motion vocabulary: spring pills, card lift with image zoom, staggered rise on entry, magnetic primary button, marquee | Custom cursor, WebGL, scroll-scrubbed text |
| getfluently.app | Spring pop on small cards (its smooth scroll was tried and removed: native scroll feels better) | Pinned horizontal scroll: nothing may force the visitor to scroll through an animation |
| inspo-1 (finance) | Rounded image stages with glass stat cards; closing call-to-action on an image; giant faded wordmark in the footer | Serif italics, green tag pills |
| nexarch (architecture) | Section rhythm: heading block on the left, row of image cards on the right; services grid; testimonials row | Circular stamp, eyebrow labels above every heading |
| business-alliance | About text with four large numbers; logo strip; numbered process list beside one tall image | |
| winter-coat card | Product card: soft square image tile, name, one spec line, price, pill button plus round icon button | Comma used as a decimal mark |
| creaenergy (solar) | One dark rounded section holding a product or service carousel | Lime pill eyebrows, giant headline over the photo |

## Colour

Light is the base and dark sections stay. Since 18 Nov 2026 the whole page also follows the device theme (`prefers-color-scheme`, no toggle, no script): every colour token is `light-dark(light, dark)` under `color-scheme: light dark`. Dark values: ground `#0b0f0a`, surface `#171d15`, sunken `#11160f`, ink `#f2f4ee`, ink-2 `#a6ad9f` (8.4:1), ink-3 `#8a9285` (6.0:1 on ground, 5.3:1 on surface), lime-wash `#22340f`, error `#ff6b57`; night panels step up (`--night` `#171d15`, `--night-surface` `#212920`, `--night-raised` `#2b3428`) so they still read as panels. Added tokens: `--on-lime` (text on lime, same in both themes) and `--on-ink` (text on an ink fill). The daytime hero keeps dark text in both themes with the `scheme-light` utility. The nav swaps to `logo-dark` in dark. Lime text stays night-only.

| Token | Hex | OKLCH | Use |
|---|---|---|---|
| `--ground` | `#F6F6F2` | `oklch(0.972 0.005 106)` | page background |
| `--surface` | `#FDFDFB` | `oklch(0.993 0.003 106)` | cards on ground |
| `--sunken` | `#EEEFE9` | `oklch(0.950 0.008 114)` | tiles inside cards, inputs, image wells |
| `--ink` | `#0B0F0A` | `oklch(0.162 0.012 139)` | text, dark buttons |
| `--ink-2` | `#565D53` | `oklch(0.469 0.018 136)` | secondary text (6.3:1 on ground) |
| `--ink-3` | `#7C8378` | `oklch(0.601 0.018 134)` | large text and icons only (3.6:1), never body |
| `--line` | `rgb(11 15 10 / 0.08)` | | hairlines |
| `--lime` | `#7ED321` | `oklch(0.783 0.212 133)` | the accent, as a fill |
| `--lime-press` | `#6AC014` | `oklch(0.725 0.204 134)` | pressed and hover state of lime fills |
| `--lime-wash` | `#E8F7D3` | `oklch(0.956 0.050 126)` | selected tile background |
| `--accent-line` | `#3F7A0C` | | 1px border of a selected choice in the calculator |
| `--accent-tint` | `#DBEDC0` | | surface of a selected choice card in the calculator |
| `--night` | `#0B0F0A` | same as ink | dark section ground |
| `--night-surface` | `#151A13` | `oklch(0.210 0.015 137)` | cards in dark sections |
| `--night-raised` | `#1E241B` | `oklch(0.251 0.019 135)` | tiles in dark cards |
| `--night-ink` | `#F2F4EE` | `oklch(0.964 0.008 122)` | text on night |
| `--night-ink-2` | `#A6AD9F` | `oklch(0.738 0.021 129)` | secondary text on night (8.4:1) |
| `--night-line` | `rgb(242 244 238 / 0.10)` | | hairlines on night |

Rules:
- Lime is a fill with `--ink` text on it (10.3:1). Lime text is allowed only on night (10.3:1). Lime text or lime icons on light surfaces fail contrast (1.7:1) and are banned. The one exception is the client's own logo in the nav (lime "LINK" on the light pill): it is a supplied brand asset, exempt from this rule.
- Lime appears on the primary action and at most one other thing per screen: the active state, the link line or a key number on night.
- No gradients on text or buttons. No yellow. No second accent.
- Semantic colours (error `#C8321E`, success uses ink with a tick, not green) appear only in forms.

## Type

One family: **Mona Sans** variable (OFL), self-hosted, `font-display: swap`, axes `wght` 200 to 900 and `wdth` 75 to 125. Fallback stack: `"Mona Sans", ui-sans-serif, system-ui, "Segoe UI", sans-serif` with a size-adjusted fallback to stop layout shift. The `display` style uses its own widened fallback face (`--font-display`, "Mona Sans Display Fallback", Arial at 118.43%), because wdth 125 is 13.8% wider than the stock fallback.

| Token | Size | Width | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|---|
| `display` | `clamp(2.75rem, 1.55rem + 4.8vw, 5.5rem)` | 125 | 600 | 1.02 | -0.03em | the h1 |
| `h2` | `clamp(2rem, 1.4rem + 2.4vw, 3.5rem)` | 120 | 600 | 1.08 | -0.025em | section headings |
| `h3` | `clamp(1.375rem, 1.2rem + 0.7vw, 1.75rem)` | 112 | 600 | 1.2 | -0.015em | block headings |
| `title` | `1.125rem` | 105 | 600 | 1.3 | -0.01em | card titles, nav brand moments |
| `lead` | `clamp(1.125rem, 1.05rem + 0.3vw, 1.3125rem)` | 100 | 400 | 1.5 | 0 | intro paragraphs |
| `body` | `1.0625rem` | 100 | 400 | 1.55 | 0 | paragraphs |
| `small` | `0.9375rem` | 100 | 450 | 1.45 | 0 | card text, form labels |
| `caption` | `0.8125rem` | 100 | 500 | 1.4 | 0.01em | meta lines, legal |
| `figure` | `clamp(2.25rem, 1.6rem + 2.6vw, 4rem)` | 118 | 600 | 1 | -0.03em | big numbers |
| `control` | `0.9375rem` | 105 | 600 | 1 | 0 | buttons, nav links, chips |

Rules:
- Width is set with `font-variation-settings: "wdth" N` through the tokens, never per component.
- Numbers that update, sit in a column or are compared use `font-variant-numeric: tabular-nums`.
- Headings `text-wrap: balance`, paragraphs `text-wrap: pretty`, measure 45 to 70ch.
- Sentence case everywhere. No uppercase labels, no eyebrow or kicker above headings, no accent colour on one headline word.
- A unit sits beside its number with a non-breaking space: `10 kW`, `580 W`, `Rs 45,000`.
- Nothing below 12px.

## Space and layout

- 4px base. Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160.
- Container: max width 1800px, gutter `clamp(1rem, 4vw, 2.5rem)`. Nav and all content share the same two edges.
- Section rhythm: `clamp(4.5rem, 9vw, 9rem)` between sections; 48 to 64px between a section heading and its content.
- **Stages.** Large image or dark blocks are rounded panels inset by the gutter, never full-bleed rectangles. This is the page's recurring shape.
- Section heading pattern: h2 on the left (max 14ch wide), one lead paragraph or a text link on the right or below. No label above it.
- Breakpoints in rem: 40 (phone to large phone), 48, 64, 80, 90. Layouts reflow at 200% browser zoom.

## Shape

| Token | Value | Use |
|---|---|---|
| `--r-stage` | `clamp(1rem, 2.2vw, 1.75rem)` | hero and feature stages |
| `--r-card` | `1.25rem` | cards |
| `--r-tile` | `0.75rem` | tiles and images inside cards (card radius minus 8px padding) |
| `--r-input` | `0.75rem` | inputs, small wells |
| `--r-pill` | `999px` | buttons, chips, nav, sliders |

Corners are concentric: inner radius = outer radius minus the padding between them.

## Depth

- Resting surfaces separate by tone only: `--surface` on `--ground`, `--sunken` inside `--surface`. No border and no shadow on resting cards.
- Hairline `--line` only where tone cannot separate: table rows, dividers inside a card, input outlines.
- Floating things (nav bar, glass cards, menus, sticky WhatsApp button, drag thumb) take the one shadow:
  `--float: 0 1px 2px rgb(11 15 10 / 0.05), 0 4px 8px rgb(11 15 10 / 0.05), 0 12px 24px rgb(11 15 10 / 0.06), 0 32px 48px rgb(11 15 10 / 0.05);`
- **Glass** is for chrome that content passes under, and for cards sitting on imagery. Nothing else.
  `background: rgb(253 253 251 / 0.62); backdrop-filter: blur(20px) saturate(1.6); box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.7), var(--float);`
  On night imagery: `rgb(11 15 10 / 0.5)` with `inset 0 1px 0 rgb(255 255 255 / 0.12)`.
  Without `backdrop-filter`, or with reduced transparency, glass becomes solid `--surface`. Never glass on glass.

## Motion

Tokens:
```
--dur-fast: 150ms;   --dur: 250ms;   --dur-slow: 650ms;
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out: cubic-bezier(0.45, 0, 0.2, 1);
spring.snappy = { stiffness: 400, damping: 30 }            // pills, tabs, toggles: no overshoot
spring.bubbly = { stiffness: 300, damping: 18 }            // small things that pop: panels, chips, logo hover
spring.soft   = { stiffness: 160, damping: 24, mass: 1.2 } // large things that settle
```

Grammar:
- **Press**: every pressable scales to 0.97 on pointer down, spring.snappy back.
- **Hover (pointer devices only)**: cards rise 4px and their image scales to 1.04 over `--dur` `--ease-out`; primary button pulls up to 4px toward the pointer (magnetic).
- **Active pill**: one shared element slides between options with spring.snappy.
- **Pop**: small items enter from `scale(0.8)` and 0 opacity with spring.bubbly. Used for roof panels, result chips, cart count.
- **Entry**: a block rises 24px and fades in over `--dur-slow` `--ease-out` once, when 20% visible, children staggered 80ms. The h1 and the hero image never animate in.
- **Number change**: digits roll or crossfade in 200ms; tabular figures so nothing shifts.
- **Marquee**: CSS transform loop, edges faded with a mask, pauses on hover and on focus within, and has a 44px pause and play button (WCAG 2.2.2).
- **Link line**: an SVG path draws once on entry (stroke-dashoffset), then one small dot travels along it on a slow loop.
- **Page scroll**: native browser scrolling. Wheel hijacking (`SmoothScroll`) was removed because projected-target scrolling caused jumpy moves, inconsistent speeds, and direction reversal when scrolling up.
- Only `transform` and `opacity` animate, with two exceptions: the link line (stroke-dashoffset) and colour, which may transition on hover and focus for links and buttons (`--dur-fast`). No `transition: all`. `prefers-reduced-motion`: springs become 150ms fades, loops stop. More exceptions, all at the owner's request, are listed under "Added in the polish round".
- Libraries: none for animation. Springs are sampled once in `src/lib/spring.ts` into CSS `linear()` easings (the `--spring-*` variables) and the Web Animations API (panel, chip and figure pops); entry (rise 24px, fade, once at 20% visible, 80ms stagger) is a data attribute toggled by one IntersectionObserver with the transition in CSS; press, hover, zoom and the marquee are CSS. There is no motion dependency. No Lenis, Motion, framer-motion, Radix or GSAP; a named effect that CSS and WAAPI cannot do needs a line here first.

## Components (build once, reuse everywhere)

| Component | Notes |
|---|---|
| `Button` | pill; sizes 44 and 52px; variants `primary` (lime fill, ink text), `dark` (ink fill, light text), `quiet` (sunken fill), `text` (ink text with arrow that slides 4px on hover). Optional round icon twin (pill + circle pair from the product card reference). `tight` narrows the side padding from 20px to 8px, for a button that shares a narrow row |
| `IconButton` | 44px circle, same variants |
| `Chip` | pill, small; `static`, `selectable` (lime-wash when selected), `stat` (number + label, glass variant) |
| `Stage` | rounded inset panel; variants `image`, `night`, `sunken`; holds any section |
| `Card` | `--surface`, `--r-card`, 8px image padding so the tile radius is concentric |
| `CategoryCard` (in `home/ShopPreview`) | image tile on `--sunken`, category name, one line, dark pill linking to the online-store collection. No products, prices or stock: products are sold on the separate store |
| `Services` row | homepage service cards in one `snap-row snap-row-inset` scroll row with faded edges, narrower `row-slide-narrow` slides (about 2.8 visible from 64rem) |
| Nav dropdowns (`Services`, `Resources`, `Outlets`) | order Shop, Services, Projects, Resources, Outlets; Services ends with "All services", Outlets lists the three cities then "All outlets". Desktop: `nav-drop`, a solid surface panel under the link, opens on hover and focus within (Tab walks in), one at a time (hovering a menu hides every other panel at once, and a closing panel takes no pointer events); phones: the children sit indented under their parent in the sheet. Products left the nav on 30 Nov (footer keeps it) |
| `CallLink` | server-rendered `tel:` link with a tiny client leaf that sends `call_click` (outlet slug and place, no number or personal data). Outlet cards and footer |
| `ProjectCard` | image with bottom caption on glass, city and system size chips. On the homepage the cards sit in one scroll-snap row (`snap-row`), equal width and height; a card's caption grows and fades in "See the project" (`slide-more`) on hover or focus within; on touch, on the slide snapped at the start edge (`ActiveSlide`, a client leaf). The inner-page grid keeps the featured first card |
| `StatBlock` | `figure` number + one-line label; source is required in content |
| `SectionHeading` | h2 left, lead or text link right; spans its container, a link sits at the right edge on the title's last baseline; `above` holds a status chip only |
| `Marquee` | generic belt with faded edges and a pause and play button; logo variant at full opacity in `--ink-2` (4.5:1 or better), hovered logo in `--ink` at scale 1.1 with spring.bubbly, belt stops while hovered |
| `Slider` | 52px touch height. A transparent native range input (hit area, keys, aria) under a sunken pill track, lime fill and floating thumb. The input is the target; a follower glides the thumb at no more than the full range per `--slider-sweep`. A wheel over it (or with focus) moves it and not the page; at a limit, or within 200ms of a page scroll, the page gets the wheel. Arrows one step, Page keys ten, Home and End the limits |
| `RollingNumber` | a figure whose digits sit in `--roll-slot` slots, keyed from the right. A changed digit rolls (spring.snappy, transform and opacity): up when the value rises, down when it falls. It flashes lime while it rolls and settles to ink. Instant under reduced motion or when the text's shape changes. `aria-hidden`; the control beside it carries the value |
| `SegmentedControl` | pill on a `--tone-track` track (visible on ground, surface, sunken, glass and night) with a sliding active element; segments 44px high, inactive text in `--tone-ink` (4.5:1 or better); an option may carry a short label for phones |
| `Field`, `Select`, `Textarea` | `--sunken` wells, `--r-input`, visible label above, error text below. `Select`'s open list is styled where the browser can (`select-menu`, see "Added in the foundation phase") |
| `Accordion` | FAQ; plus rotates to a cross, height animates with spring.soft |
| `LinkDiagram` | SVG line diagram of sun, panel, inverter, home, battery, grid |
| `Nav` | floating glass pill (radius `--r-nav`): wordmark, five links, quote button. After 80px of scroll it springs narrower into an island and the wordmark becomes the S emblem. Under 64rem the three-line button (`NavMenu`) turns into an X and the pill itself grows downward into a panel with the links, which arrive one by one; closing fades the links, then the panel shrinks back. A disclosure, not a modal. Under 40rem the quote button lives in the panel, top right, not in the header. No badges. `variant="bar"` (the calculator page only, 30 Nov 2026): the same glass header as a full-width bar fixed to the top, `--bar` high, square corners; it never becomes an island (`NavShrink` is not mounted) |
| `Footer` | full-bleed night band, square corners, flush with the page bottom; its content sits on the page width: outlets from content as three columns aligned row by row with subgrid (city, "Company outlet", one-line address, one mobile number, hours; empty rows keep their space), link columns, giant faded SolarLink wordmark |
| `Outlets` (home, "Visit a shop.") | three solid cards. From `lg` they share five row tracks by subgrid, the footer's technique (heading with chip, address, phones, hours, actions; a missing field leaves an empty cell, no fixed heights), so every row lines up. Stacked, a missing field renders nothing. The chip reads "Head office" on Lahore and "City office" on the others (the "Awaiting client" chip is not used here). Actions are the same in every card: two rows on a four-column grid with a `--spacing` 2 gap, at every width. Dark "Get directions" spans all four columns; below it quiet "Call this shop" and quiet "WhatsApp" span two each (50/50). Each label stays on one line (`tight` Buttons) (official glyph; accessible name "WhatsApp this shop") |
| `WhatsAppButton` | routes to the nearest outlet's number from content; carries a prefilled message |
| `Price` | one formatter: `Rs 45,000`, no decimals; `priceMode` switch `show`, `ask`, `hidden` in content |

Icons: lucide, 1.75 stroke, 20 and 24px, `currentColor`. Never inside tinted squares.

## Imagery

- Clean CGI renders with soft morning light: Pakistani flat-roof houses, shops and farms, product renders on a seamless `--sunken` backdrop. No stock photos of foreign pitched roofs, no scroll video.
- Real install photos (when the client sends them) go in Projects only, colour-matched, never mixed into the same row as CGI.
- Every image: AVIF and WebP, explicit width and height, alt text from content. Hero image is preloaded and is the LCP element together with the h1.
- Generated images keep a sidecar note (prompt, tool, date) in `design/img/`.

## Words

- Brand is written **SolarLink**.
- Headlines are plain claims. Buttons are verb plus object: "Get a free quote", "Send on WhatsApp", "See the project".
- Every number on the site has a source in the content file. The banned-claims list in `CLAUDE.md` is checked by script.
- Estimates are labelled as estimates.

## Hard rules

1. All copy and every business fact lives in `src/content.ts` (and `src/content/*.ts` for long lists). Components hold no literal text, phone, address, price or brand name.
2. Components use tokens only. No raw hex, px radius, shadow or duration outside the token file. A lint rule blocks them.
3. Reuse before building: a new component needs a line in this file first.
4. One primary action per screen. One accent per view.
5. No kickers, gradient text, glass on glass, cards inside cards, emoji as icons, decorative section numbers.
6. Every control has hover, focus-visible (2px ink ring, 2px offset; lime ring on night), active, disabled and loading states. Touch targets 44px or more.

## Added in the foundation phase

No value above changed. These tokens were missing and are now in `src/styles/tokens.css`:

| Token | Value | Why |
|---|---|---|
| `--dur-marquee` | `48s` | one loop of the marquee belt ("slowly") |
| `--press-scale`, `--hover-zoom` | `0.97`, `1.04` | the Motion grammar numbers, as tokens |
| `--ring-width`, `--ring-offset` | `2px`, `2px` | the focus ring |
| `--measure-heading` | `14ch` | section heading max width (`max-w-heading`) |
| `--tone-surface`, `--tone-sunken`, `--tone-ink`, `--tone-ink-2`, `--tone-on-ink`, `--tone-line`, `--focus` | aliases | point at the light tokens, and at the night tokens inside a night Stage, so one component serves both grounds (`bg-tone-surface`, `text-tone-ink`) |

Other choices: the accordion panel height animates with a CSS keyframe on `--dur-slow` and `--ease-out` (the spring.soft look, not a true spring). Select is the native `<select>` styled as a well. Its open list (30 Nov 2026, utility `select-menu`) uses the customizable select (`appearance: base-select`) inside `@supports`; other browsers keep the system list. No script. The list: `--tone-surface`, `--r-input`, 1px `--tone-line` border, `--float`, 4px padding; rows 44px or more with the concentric radius; hover and keyboard focus take `--tone-sunken` (focus also the ring, inside the row); the selected row takes `--accent-tint`, bold text and a tick at its end. The chevron turns half way round (transform, `--dur`); the list fades in and drops 8px (`--dur-fast`, opacity only under reduced motion) and closes at once.

## Added in phase 3 (chrome, hero, brand belt)

No existing value changed. New tokens in `src/styles/tokens.css`: `--haze` (warm light wash over the hero image), `--panel-base`, `--panel-shadow` (roof panel object, drawn on the image), `--link-shadow` (legibility of the link line on the image), `--hero-height` (`min(92svh, 53.75rem)`), `--t-figure-compact-size` (2.75rem, big figure on short desktop windows), `--t-stat-size` and `--t-stat-size-lg` (result card figures), `--t-giant-*` (footer wordmark), `--measure-display` 11ch, `--measure-lead` 29ch, `--measure-lead-wide` 36ch. Utilities: `page-width` (nav, stages and content share the page edges: gutter inside the viewport, 1800px at most), `nav-width`, `hero-art`, `short:` variant (desktop windows 50rem high or less). Phase 3 components: `Nav` (native dialog sheet under 64rem), `Footer`, `Hero` with `SizingProvider`, `SizingCard`, `ResultCard`, `RoofPanels`, `LinkLine`, `BrandBelt`.

## Added in the QA fix round (16 Nov 2026)

No existing value changed. New tokens in `src/styles/tokens.css`:

| Token | Value | Why |
|---|---|---|
| `--track`, `--night-track`, `--tone-track` | `rgb(11 15 10 / 0.1)`, `rgb(242 244 238 / 0.16)`, alias | the segmented-control track: a translucent tint reads on ground, surface, sunken and glass; the night one on night |
| `--dur-draw` | `1100ms` | the hero link line draws once |
| `--delay-draw` | `350ms` | wait for the hero image to paint before it draws |
| `--dur-route` | `9s` | one loop of the dot along the link diagram's route |
| `--hero-height-short` | `calc(100svh - 1.5rem)` | desktop windows 50rem high or less: the hero stage fills the window (12px above and below), so the h1 and the lead clear the nav and the sizing card by 24px or more |

Rules added: inside a glass card text is `--ink`, not `--ink-2` (the glass lets the image through, so `--ink-2` fails 4.5:1). One lime primary per screen: the nav's quote button is the `dark` variant. A link smaller than 44px keeps its look and gets a 44px hit area (`hit-area` utility). A card with one text link uses a stretched link (`stretched` and `card-focus` utilities): one tab stop, the focus ring on the card. Script reads durations and easings from these tokens (`src/lib/tokens.ts`); no raw numbers in components.

## Added in the polish round (16 Nov 2026)

Owner requests. Where they break an earlier rule, the exception is named here and applies only to the thing named.

Layout:
- The hero stage starts 12px under the floating nav (96px from the top) on desktop; the nav no longer overlaps it. `--hero-height` is `min(calc(100svh - 7.5rem), 53.75rem)`, `--hero-height-short` is `calc(100svh - 6.75rem)`.
- Homepage order: hero, brand belt, about, the link, services, reviews, shop, projects, outlets, questions, closing call.
- Reviews are quote cards: a row of three, the middle one on ink with a lime mark. Old-site testimonials are unconfirmed content (preview builds only). No rating, count or schema.
- The closing call is a sunken stage with no image: heading and line left, buttons right.
- The footer is the one full-bleed element on the page.
- A segmented control may span its column on phones (`w-full sm:w-max`).

Motion exceptions to "only transform and opacity":
- The nav's width transitions when it becomes an island and when the menu opens (`--dur-snappy`, `--spring-snappy`).
- The nav menu panel and the hero's roof message animate their height (grid rows `0fr` to `1fr`). Text fades in after the height has grown and fades out before it shrinks.
- Under 64rem the hero dock's top margin follows the roof message's height through `--dock-lift` (set from a ResizeObserver, never transitioned), so the card grows upward over the image and the slider stays under the finger.
- Added 30 Nov 2026: the header (island and pill, mobile and desktop) fades out (opacity, `--dur`, `--ease-out`) when the page is scrolled fully down and back in as soon as the user scrolls up. An IntersectionObserver on the footer's end marker drives it (`NavFade`, `nav-fade` utility). The marker is `--spacing` 4 high: the header hides when 90% of it shows and returns only when all of it has left, so a few pixels of jitter at the bottom never toggle it. Only the glass `<nav>` fades, never `<header>` or another ancestor: an ancestor below opacity 1 becomes the backdrop root and the blur drops. The `nav-morph` transition therefore carries opacity beside width. While hidden it takes no pointer events but stays in the DOM and tab order; focus inside it shows it. Not on pages too short to scroll, not while the phone menu is open. Under reduced motion it is a plain linear `--dur-fast` crossfade. From 48rem the footer is one viewport (`svh`) high; the wordmark takes the height left and scales to fit.
- The roof panels are redrawn on one canvas (`RoofPanels`); they keep the same scale and fade grammar. Cell lines are drawn only when they are 3 device pixels or more apart.
- None of these run under reduced motion (the header's crossfade is opacity only, not one of the exceptions).

Other exceptions:
- Lime text on a light ground: a rolling digit only, and only while it rolls.
- Icons: the menu button is three line elements that morph into an X, not the lucide icons.
- The S emblem (`public/images/brand/emblem.*`) is cut from the wordmark until the owner supplies the real emblem. The favicon is the panel-and-sun mark from the client's badge (night run, below).

New tokens in `src/styles/tokens.css`:

| Token | Value | Why |
|---|---|---|
| `--project` | `300ms` | how far ahead wheel speed is projected (the slider) |
| `--slider-sweep` | `600ms` | fastest full-range travel of the slider thumb |
| `--roll-slot` | `0.88ch` | width of one digit slot in a rolling number |
| `--dock-overlap` | `7rem`, `5.5rem` from 40rem | how far the hero dock overlaps the image under 64rem |
| `--r-nav` | `1.875rem` | half the nav row: a pill at rest, the same corners on the open panel |
| `--panel-frame`, `--panel-cell`, `--panel-edge`, `--panel-line` | see file | roof panel frame, cells, front edge, cell lines (canvas) |
| `--panel-sheen`, `--panel-sheen-fade` | see file | one sweep of light across the whole array |
| `--panel-contact`, `--panel-contact-blur`, `--panel-contact-x`, `--panel-contact-y` | see file | contact shadow under the array |
| `--breakpoint-3xl` | `112rem` | wide screens: inner-page side headings take 2 of 12 columns so the text column starts near a fifth of the page (30 Nov 2026) |
| `--backdrop-blur`, `--backdrop-zoom` | `6px`, `1.15` | text cards with a backdrop photo (30 Nov 2026): blurred, zoomed, with a `--tone-surface` vignette (`card-backdrop`) so the text stays readable |

Removed: `--panel-base`, `--panel-shadow`, the `panel-face` utility, the Lenis dependency, `MenuSheet`, `SmoothScroll`, `--scroll-reach`.

Added 18 Nov 2026: `--on-lime`, `--on-ink`, the dark values above, utility `scheme-light`. Inner pages: h1 uses the `display` size since the night run (see "Inner pages, night run" below).

Home fixes, 18 Nov 2026 (night run):
- `--dur-island` (`600ms`, the 150ms fade under reduced motion) and `--ease-soft` (`cubic-bezier(0.32, 0.72, 0, 1)`): the nav turning into the island and back, and the logo and emblem crossfade, both directions. The width is instant under reduced motion; the phone menu keeps spring.snappy. Utility `dur-island`.
- `emblem-dark.{webp,png}`: the S emblem with its dark parts in `--night-ink`, used in dark.
- Favicons (`src/app/icon.png`, `apple-icon.png`) come from the client's own badge (`design/img/brand-badge.png`, the old site's favicon): its panel-and-sun mark on an ink disc in a lime ring, wordmark dropped (`scripts/brand.mjs`). This replaces the ink S on a lime tile.
- Utilities `snap-row`, `row-slide`, `row-slide-wide`: a horizontal scroll-snap row to the window edges, masked gutters, no scrollbar; about 1.15 cards on phones, 1.6 on tablets, 2.5 from 64rem.
- The marquee's pause button is the `dark` IconButton: the sunken one did not show on the ground.


## Inner pages, night run (18 Nov 2026)

Owner note 12: the inner pages were "way too simple and plain". Plan: `docs/handover/fable-inner-pages-plan.md`. No existing token changed.

Components (all in `src/components/pages/`, used only by `InnerPage`):

| Component | Notes |
|---|---|
| `PageHero` | type-led: h1 at `display`. A landscape render fills an image stage with a frosted glass panel for h1 and lead from 64rem (`scheme-light`, text `--ink`); under 64rem the text sits above the stage. A square render (products) is a split: text left, render on a sunken stage right. No image: a sunken stage. Breadcrumbs and the awaiting chip above. Never animates in |
| `QuoteDock` | glass pill fixed bottom-centre: page title (from 48rem), the lime quote button, the dark round WhatsApp button when the Lahore number is shown. Rises in (transform and opacity, `--spring-snappy`) once the hero has left the view; steps aside while the sizing card, the closing call or the footer is on screen, so lime stays one per view. Inert while hidden, instant under reduced motion, not on legal pages |
| `Block` | one block: heading, ground and body. Grounds by type: steps and shop on night (two night stages at most per page, the rest fall back to sunken), diagram, sizing and facts on sunken, the rest on the page ground. Prose, facts and FAQ use the side-heading grid from 64rem |
| `blocks/StepsBlock` | the `steps` block: an `ol` drawn as one roadmap. Each stage is a round `--control-lg` node holding its lucide icon (a key from `content/pages/stepIcons.ts` by stage title, or `icon` on the item; `CircleDot` when neither) on one continuous 2px path in `--tone-ink-2`, with title and text beside it. The start node is a solid ink disc; the finish node is a solid disc with a second ring (shape, not colour; no lime). Below 64rem, in a reading column, and above 8 stages: path down, nodes left, text right. From 64rem on the wide layout: path winds across, nodes alternate high and low (14 spacing steps apart), text above the high ones and below the low ones, on an n+1 column grid so each text spans two columns. Segments are inline SVG curves with `non-scaling-stroke`, so any count and width stays joined. Only nodes and text use the entry reveal; the path is still |
| `blocks/FactLink` | a `facts` value that books something (content field `whatsapp`): the value, underlined, and `ArrowUpRight` as one WhatsApp link to the Lahore outlet with the message and accessible name from content, a 44px `hit-area`, `focus-ring`, new tab. Plain text when the number is not shown. Sends `whatsapp_click` (place `card`) |
| `blocks/DiagramBlock` | `LinkDiagram` opened on the page's system type (`initial`) |
| `blocks/SizingBlock` | the home `SizingCard` (`slot` prop) in a solid card; config from `sizingConfig()` (moved out of `Hero`). In both places the card's lime button is the "Open calculator" link to `/solar-calculator/`; the bill goes over in the saved tool state (never the URL), units as rupees. The dark round WhatsApp `IconButton` beside it is its own tab stop and sends the sized system; it shows only when the Lahore number does |
| `blocks/QuoteFormBlock` | the `QuoteForm` island (`src/components/quote/`, new 23 Nov 2026) in a solid card on a sunken stage: name, phone, outlet and property as `SegmentedControl`s, optional bill and message in `Field` and `Textarea`. Posts to the Worker, then opens WhatsApp; errors in a `role="alert"` line and under each field. Hides the dock while on screen (one lime per view) |
| `blocks/ShopBlock` | night stage, one shop category's `CategoryCard` with its store link |
| `blocks/ProjectsBlock` | the home projects as `ProjectCard`s |
| `blocks/BrandsBlock` | the `BrandRows` under a heading |
| `ui/BrandRows` | brand logos in two `Marquee` belts (inverters, solar panels), each logo in a 144 by 40 box, greyscale at 50% opacity, full colour on hover; a brand without a logo file shows its name |
| `blocks/FeatureBlock` | a statement on its own sunken or night stage, optionally with a render (never the hero's own) |

Projects and brands are unconfirmed, so a production build renders none of them. Shop renders in production: it holds category panels only, linking to the online store.

`LinkDiagram` now picks its wide or tall layout from its own width (container query `@3xl`, 48rem), not the window, so it reads in a narrow reading column. Utilities: `quote-dock`, `dock-safe`, `steps-road` (the steps roadmap layout and path), `scrollbar-none` (a scroll row inside a stage).

## Tools (23 Nov 2026)

No token changed. Components in `src/components/tools/`, used only by the `tool` block of `InnerPage` (`blocks/ToolBlock`). Each tool island is its own lazy chunk (`next/dynamic`), so the home page JS does not grow.

| Component | Notes |
|---|---|
| `blocks/ToolBlock` | the `tool` block body on a sunken stage: lead, then the island. `bill` and `net-billing` render the "Awaiting verified tariff data" card (solid surface, one `Button` to the solar calculator) until `src/data/tariffs.ts` is confirmed |
| `ToolIsland` | client switch that lazy-loads `LoadTool`, `BatteryTool` or `SolarTool`; server-rendered first, so inputs and the starting result are in the HTML |
| `ToolShell` | the frame all three share: inputs on a solid card (7 columns from 64rem), result card (5 columns, sticky): one big figure, a 2-column grid of the rest, a debounced `role="status"` sentence, assumptions, data date, shop `Select`, the lime WhatsApp `Button` (the quote page when no number is shown) and a quiet reset. Also exports `NumField`, a `Field` number input that keeps what is being typed until blur |
| `LoadTool` | appliance list as `NumField` quantities (label = appliance, hint = "Typical ..., check the label"); a row with a quantity opens watts, daytime hours and night hours |
| `BatteryTool` | watts, hours, voltage `Select`, depth of discharge and inverter efficiency as editable assumptions; a quiet button copies the night load from the load calculator |
| `SolarTool` | `SegmentedControl` Rs or units, the home `Slider`, shared sizing constants from `sizingConfig()`; a quiet button takes the load calculator total as units a month |

Values persist in `localStorage` (`solarlink.tools.v2` since 30 Nov 2026, `useToolState`; v1 is ignored, not migrated) and are shared between tools and the solar calculator. The dock steps aside while a tool is on screen (`data-dock-hide`), so lime stays one per view. Maths in `src/lib/tools/*.ts`, checked by `scripts/tools-check.mjs`.

Added 30 Nov 2026 (owner request):
- Project scroll row: the open card's caption height animates (`grid-template-rows` 0fr to 1fr, `--dur-snappy`) while its link fades in (linear, `--dur-slow`); closing, both start together (fade `--dur`). A card opens on hover (`hover: hover` and `pointer: fine`) and on focus within; on touch the scroll-picked active slide opens. Exception to "only transform and opacity" for `slide-more` only. Reduced motion: the height is instant, only the fade remains. The featured wider first card in the homepage row is gone, so widths never change while snapping.

## Immersive solar calculator (30 Nov 2026, owner request)

Components in `src/components/calculator/`, loaded as one lazy island (`CalculatorIsland`, `next/dynamic`) on `/solar-calculator/`, so the home JS budget is untouched.

The page is only the header bar and the calculator (owner, 30 Nov 2026): no visible breadcrumb, intro, content blocks, closing call, footer or dock. A page doc opts in with `layout: "calculator"`. The h1 is visually hidden; title, description, canonical, Open Graph and `BreadcrumbList` stay; no FAQ schema.

| Component or token | Notes |
|---|---|
| `site/SiteFrame` | `Nav`, the page, `Footer`: the chrome of every other page (moved out of the root layout, so a page can leave it out) |
| `pages/CalculatorPage` | `Nav variant="bar"`, `main` with the hidden h1, the calculator island and the page's schema |
| `--bar` (`3.75rem`, `bar` spacing) | height of the bar header |
| `--calc-strip` (`18rem`) | room the sticky phone strip takes, for scroll padding so a focused control is not under it |
| `calc-fixed` utility | the window height under the bar (`100svh - --bar`) |
| `roomy:` variant | windows 35rem high or more: only there does the phone strip stick (reflow at 200% zoom) |
| `--calc-column` (`35rem`, `max-w-calc`) | width of the options column |
| `--t-tile-figure-size` (`clamp(1.0625rem, 1.6vw, 1.5rem)`), `text-tile-figure` utility | result figures from 64rem, three tiles in a row: `h3` weight, width, leading and tracking, sized so the longest figure fits a tile |
| `--calc-caption` (`1.25rem`) | height kept free under the stage picture for the lower part of the caption pill |
| `tone-on-light` utility | on the options half the page is `--surface`, so there cards are `--sunken` and the wells and tracks inside them `--surface` (it swaps `--tone-surface` and `--tone-sunken`). Goes on card wrappers only, never on the whole column |
| `choice-card` utility | focus ring of a selectable card (`focus-visible` only): at offset 0, so it hugs the card's 1px border and a selected, focused card shows one outline, never two |
| `--accent-line` (`#3F7A0C`) | the 1px border of a selected choice in the calculator. A dark lime: `--lime` itself is under 3:1 on light; this is over 4:1 on `--surface`, `--sunken` and `--accent-tint` |
| `--accent-tint` (`#DBEDC0`) | surface of a selected choice card: visibly darker than the unselected `--sunken` card, not only greener; `--ink-2` text on it stays over 4.5:1 |
| Selected choice (owner, 30 Nov 2026) | every choice in the calculator (project cards, system cards, the segmented controls) is calm: no heavy border, no double outline, no tick. The selected one has one 1px `--accent-line` border (the others a transparent 1px, so nothing moves) and, so it does not rest on colour, a bolder title; a card also takes `--accent-tint`. Segmented controls: the border goes on the sliding pill |

Scroll padding for the bar and the strip is set on `html:has([data-calc-app])` in `globals.css`.

**Follows the device theme** (owner, 30 Nov 2026, reversing the earlier "light in both themes"). The calculator uses the same `light-dark()` tokens as the rest of the site; there is no `color-scheme` override, and the bar header uses `logo-dark` and `emblem-dark` in dark. The left half is the stage (`--sunken`), the right half `--surface`. The renders are light pictures on a near `#EEEFE9` backdrop, so the artwork frame (`CalcStage`) takes `scheme-light` and `bg-sunken`: it stays a light picture, its feathered edges melting into its own light ground, and sits on the dark stage like a lit window. The caption pill below it is glass and follows the theme. Selected choices use `--accent-line` and `--accent-tint` (both have dark values; `--ink-2` on the dark tint is about 4.8:1). The header stays glass.

Types in `src/lib/calc/types.ts`, copy in `src/content/calculator.ts`, maths in `src/lib/calc/estimate.ts`. Ideas taken from references, the look stays ours. Owner exception: the page shows a rupee bill-saving figure, labelled as an estimate (see `CLAUDE.md` rule 9). The panel is always solar panels: no panel type option.

| Component | Notes |
|---|---|
| `CalculatorBlock` | provider, then `CalculatorShell`. The whole of the calculator page under the header |
| `CalculatorShell` (split layout) | from 64rem two halves that reach the window edges: the left (`--sunken`) is sticky and exactly fills the window under the bar: the three result tiles in one row, 24px in from the edges (32px from 80rem), the period toggle under them left aligned, then the stage, centred, filling the height that is left, 16px in from the sides. The right is `--surface` with its options in one centred `--calc-column` column with wide side margins, and only it moves (native page scroll, `position: sticky` only, no pinning, no scroll gating). Under 64rem the stage is a compact strip stuck under the bar (whole picture at 144px high, its caption pill, plus one headline tile) and the options scroll under it; the full result tiles and the period toggle sit in the summary group at the end, above the WhatsApp button, which sits in the dock position (By bill only: see `SummaryButton`) |
| `ResultTiles` | three `StatBlock` style tiles on `--surface`: estimated bill saving (the figure has a leading "~", on screen only: screen readers get the plain amount after the "Estimated bill saving" label; no "~" at zero; no tag), energy generated, system size with panels; a `SegmentedControl` Per day / Per month / Per year, left aligned. From 64rem the three share one row and one set of grid rows (subgrid: label, figure, note), figures at `text-tile-figure`. Under 64rem the saving spans the full width, the other two side by side from 40rem, figures at `h3`. Figures use `RollingNumber`. `compact` variant is the single headline tile |
| `CalcStage` | the picture has no box of its own: no fill and no frame, it lies on the soft half. 4:3 (CLS 0), never cropped, as large as the space allows (size container, `--calc-caption` kept free below it); the compact one is 144px high and 4:3. A caption pill on glass ("Home, by bill") sits centred over the picture's empty bottom margin. A room render's backdrop is not perfectly flat, so its edges are feathered (a static CSS mask, 10% at the sides, 5% top and bottom; outside renders are not feathered). By bill: the project's outside image, crossfading on project change (opacity only). By appliances: the outside image scales up toward the project's window point and fades out while the room scales 1.12 to 1 and fades in, about 700 ms, `soft` spring; switching back reverses it. Retargets on fast clicks, never jumps. A picture that is not in content yet leaves the stage empty (no `<img>`, no request) |
| `RoomScene` | the empty room image plus one absolutely placed transparent `<picture>` per added appliance, placed by percentage box from content. A cut-out fades and lifts in 8px with `bubbly`; removal fades out. Appliances with no slot still count in the numbers and have no picture. This runs once content has an empty room and slots; until then the full-room render alone stands in (no cut-outs or badges) |
| `QuantityBadge` | round badge on the top corner of a cut-out when quantity is above 1, number in a `RollingNumber`, `--ink` fill with `--on-ink` text (lime stays for the primary action) |
| `ProjectScroller` | the "Type of project" heading with the small `<` `>` `IconButton`s at the right of the heading row, so they never cover a card; each hides at its end. Under it, roomy cards (208px wide, 20px padding) in a horizontal scroll-snap row, edges faded with a CSS mask; arrow keys scroll; native scrolling, no wheel hijack. Cards are text only: a name that stays on one line and one plain line from content, no image. Selected card as in "Selected choice"; other cards have no visible border. `choice-card` focus |
| `OptionsPanel` | the right column is six groups, each with an `h2` at `h3` size, 16px to its content, 32px between groups (48px from 64rem; no other margin or padding adds to it): type of project; city (`Select`, "Lahore, LESCO"); calculate by (`SegmentedControl` at full width, 56px segments); the monthly bill or the appliances; system type; your summary (WhatsApp button and estimate disclaimer; under 64rem the full result tiles first). Where the heading already names a control, its own label is for assistive technology only |
| `BillInput` | one card with 24px padding (32px from 64rem): the bill as a large figure, the existing `Slider`, and a number `Field` for the monthly bill in rupees |
| `SystemTypeCards` | two selectable cards with 24px padding, On-grid and Hybrid (radio group, `choice-card` focus, "Selected choice"). Both always end with a battery line on its own row under the description: On-grid "No battery", Hybrid "~{kwh} kWh battery", sized as the hybrid system whichever is selected. The two cards are always equal in height (also stacked), and selecting never changes it |
| `ApplianceList`, `ApplianceRow` | one row per appliance, rows parted by hairlines, 16px above and below: name, a `- n +` stepper (44px targets), then day hours and night hours, always visible, as two compact number fields (`Field compact`: caption label above, 44px well, 80px wide). One line where the row has room; else the name takes the first line and the controls sit right aligned under it. Every row breaks the same way, so the columns stay aligned |
| `ClearAppliances` (in `ApplianceList.tsx`) | a "Clear" text button on the "Appliances you run" heading row, at the column's right edge, on the heading's baseline, outside the `h2`. `text-small`, `--ink-2`, always underlined; hover: `--ink` and a 2px underline; `focus-ring`. 44px target through `min-w-control` and `hit-area`, adding no height to the row. Named "Clear all appliances". Sets every appliance's quantity, day hours and night hours to 0 (watts stay; one list for all project types, shared with the load tool), so every result reads zero. A quantity raised afterwards stays at zero energy until hours are entered |
| `Select`, `SegmentedControl` options | `Select` takes `tall` (64px) and `hideLabel` (label kept for assistive technology); `SegmentedControl` takes `size="lg"` (56px segments, full width) |
| `SummaryButton` | the lime primary "Get summary on WhatsApp": opens `wa.me` for the city's mapped outlet with a message built from every selection and result; the quote page when no number is shown. Under 64rem it sticks to the bottom of the window in By bill mode only; By appliances it sits at the end of the summary, so it never covers the list's steppers and hours fields (WCAG 2.2 target size) |

Motion: only `transform` and `opacity`; `will-change` is set during a transition and removed after. Under `prefers-reduced-motion` every stage transition is a plain 150 ms crossfade. No new motion exception.

`Stage` clips with `overflow: clip` (since 30 Nov 2026), not `hidden`: it looks the same but is no scroll container, so `position: sticky` inside a stage (the tool result card) follows the window.
