import { expect, test } from "@playwright/test";

test("desktop nav: links reachable by Tab, Enter follows a link", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });
  const n = await page.locator("header nav ul.lg\\:flex a").count();
  expect(n).toBeGreaterThanOrEqual(5);
  // Links are told apart by position, not href: "All services" and "All outlets" repeat their parent's href.
  const seen: number[] = [];
  let last: string | null = null;
  // Room for the skip link and the logo before the first nav link.
  for (let i = 0; i < n + 3 && seen.length < n; i++) {
    await page.keyboard.press("Tab");
    const at = await page.evaluate(() => {
      const links = [...document.querySelectorAll("header nav ul.lg\\:flex a")];
      const index = links.indexOf(document.activeElement as Element);
      return index < 0 ? null : { index, href: links[index].getAttribute("href") };
    });
    if (at) {
      seen.push(at.index);
      last = at.href;
    }
  }
  expect(seen).toEqual(Array.from({ length: n }, (_, i) => i));
  // The row ends on the external store; Enter is tried on the internal link before it.
  expect(last).toMatch(/^https:/);
  await page.keyboard.press("Shift+Tab");
  const href = await page.evaluate(() => document.activeElement?.getAttribute("href"));
  expect(href).toMatch(/^\//);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(`${href}$`));
});

test("phone menu: Enter opens, Tab reaches links, Escape closes and returns focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });
  const button = page.locator("header nav button[aria-controls]");
  await button.focus();
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(page.locator("#nav-panel a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(button).toBeFocused();
});

// An ancestor of the glass nav below opacity 1 becomes its backdrop root, so the blur drops (the footer blink).
// So only the nav may fade. And a few pixels of scroll jitter at the bottom must not toggle the header again.
test("header fade: only the glass nav fades, once and smoothly, and does not blink at the page bottom", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });
  const fade = await page.evaluate(async () => {
    const header = document.querySelector("body > header")!;
    const nav = header.querySelector("nav")!;
    const w = window as unknown as { toggles: number };
    w.toggles = 0;
    new MutationObserver((records) => (w.toggles += records.length)).observe(header, { attributes: true, attributeFilter: ["data-hidden"] });
    const navOpacity: number[] = [];
    let ancestorMin = 1;
    window.scrollTo(0, document.documentElement.scrollHeight);
    const start = performance.now();
    while (performance.now() - start < 1000) {
      await new Promise(requestAnimationFrame);
      navOpacity.push(Number(getComputedStyle(nav).opacity));
      for (let el = nav.parentElement; el; el = el.parentElement) ancestorMin = Math.min(ancestorMin, Number(getComputedStyle(el).opacity));
    }
    return { navOpacity, ancestorMin };
  });
  expect.soft(fade.ancestorMin, "opacity on an ancestor of the glass nav").toBe(1);
  expect.soft(fade.navOpacity.at(-1)).toBe(0);
  expect.soft(fade.navOpacity.some((o) => o > 0 && o < 1), "the nav fades, it does not snap").toBe(true);
  expect.soft(fade.navOpacity.every((o, i) => i === 0 || o <= fade.navOpacity[i - 1]), "one fade, no blink").toBe(true);

  await page.evaluate(async () => {
    const bottom = document.documentElement.scrollHeight - window.innerHeight;
    for (let i = 0; i < 10; i++) {
      window.scrollTo(0, bottom - (i % 2 ? 0 : 3));
      await new Promise((r) => setTimeout(r, 60));
    }
  });
  const toggles = () => page.evaluate(() => (window as unknown as { toggles: number }).toggles);
  expect(await toggles(), "data-hidden toggles at the boundary").toBe(1);
  await page.evaluate(() => window.scrollBy(0, -40));
  await expect(page.locator("body > header")).not.toHaveAttribute("data-hidden", "");
  await expect(page.locator("body > header nav").first()).toHaveCSS("opacity", "1");
  expect(await toggles()).toBe(2);
});

test("hidden header: no pointer events, keyboard focus shows it", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });
  const header = page.locator("body > header");
  const nav = header.locator("nav").first();
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(nav).toHaveCSS("opacity", "0");
  const caught = () =>
    nav.evaluate((n) =>
      [n, ...n.querySelectorAll("a, button")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && n.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
      }),
    );
  expect(await caught()).toBe(false);
  const link = nav.locator("a").first();
  await link.focus();
  await expect(header).not.toHaveAttribute("data-hidden", "");
  await expect(nav).toHaveCSS("opacity", "1");
  await link.blur();
  await expect(nav).toHaveCSS("opacity", "0");
});

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`header fade transition, motion ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    const nav = page.locator("body > header nav").first();
    if (reducedMotion === "reduce") {
      // A short plain crossfade and nothing else, also with the phone menu's state on the nav.
      for (const open of [false, true]) {
        await nav.evaluate((n, v) => n.toggleAttribute("data-open", v), open);
        await expect(nav).toHaveCSS("transition-property", "opacity");
        await expect(nav).toHaveCSS("transition-duration", "0.15s");
        await expect(nav).toHaveCSS("transition-timing-function", "linear");
      }
    } else {
      await expect(nav).toHaveCSS("transition-property", "width, opacity");
      await expect(nav).toHaveCSS("transition-duration", "0.6s, 0.25s");
    }
  });
}

const sizes = [
  { width: 1920, height: 1080 },
  { width: 1600, height: 1000 },
  { width: 1440, height: 900 },
  { width: 1280, height: 720 },
  { width: 1024, height: 768 },
];
for (const size of sizes) {
  test(`header fades out at the page bottom and back in on scroll up; footer fits ${size.width}x${size.height}`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto("/", { waitUntil: "networkidle" });
    const header = page.locator("body > header");
    const nav = header.locator("nav").first();
    await expect(nav).toHaveCSS("opacity", "1");
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(header).toHaveAttribute("data-hidden", "");
    // The nav is what fades; the header, its ancestor, must stay opaque.
    await expect(nav).toHaveCSS("opacity", "0");
    await expect(header).toHaveCSS("opacity", "1");
    await expect(header).toHaveCSS("pointer-events", "none");
    // The page's footer, not the <footer> inside each testimonial quote.
    const box = await page.getByRole("contentinfo").evaluate((f) => {
      const r = f.getBoundingClientRect();
      return {
        h: r.height,
        scrollW: f.scrollWidth - f.clientWidth,
        // Element boxes, not scrollHeight: that also counts the giant glyphs' empty descender space.
        lowest: Math.max(...[...f.querySelectorAll("*")].map((el) => el.getBoundingClientRect().bottom - r.top)),
        wm: f.querySelector(".wordmark")!.getBoundingClientRect().bottom - r.top,
      };
    });
    expect(box.h).toBeLessThanOrEqual(size.height + 1);
    // It fits: nothing is clipped by the band, and the wordmark ends inside it.
    expect(box.scrollW).toBeLessThanOrEqual(0);
    expect(box.lowest).toBeLessThanOrEqual(box.h + 1);
    expect(box.wm).toBeLessThanOrEqual(box.h + 1);
    await page.evaluate(() => window.scrollBy(0, -200));
    await expect(header).not.toHaveAttribute("data-hidden", "");
    await expect(nav).toHaveCSS("opacity", "1");
    await expect(header).toHaveCSS("opacity", "1");
  });
}
