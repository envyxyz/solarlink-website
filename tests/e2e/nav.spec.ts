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
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(`${last}$`));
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
    await expect(header).toHaveCSS("opacity", "1");
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(header).toHaveAttribute("data-hidden", "");
    await expect(header).toHaveCSS("opacity", "0");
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
    await expect(header).toHaveCSS("opacity", "1");
  });
}
