import { expect, test } from "@playwright/test";
import { calculatorContent as c } from "../../src/content/calculator";
import { hero } from "../../src/content/home";
import { PAGES } from "./pages";

// The hero card's bill arrives in the calculator, in By bill mode, with nothing in the URL. A saved "By appliances" choice is overridden.
for (const [unit, typed, rupees] of [["Rs", 82000, 82000], ["Units", 750, 750 * c.numbers.ratePerUnit.value]] as const) {
  test(`home: Open calculator carries the bill over (${unit})`, async ({ page }) => {
    await page.addInitScript(() => {
      if (!localStorage.getItem("solarlink.tools.v2")) localStorage.setItem("solarlink.tools.v2", JSON.stringify({ calcMode: "appliances" }));
    });
    await page.goto("/", { waitUntil: "networkidle" });
    const card = page.getByRole("region", { name: hero.sizingLabel, exact: true });
    if (unit === "Units") {
      await card.locator("label").filter({ hasText: unit }).click();
      await expect(card.getByRole("radio", { name: unit })).toBeChecked();
    }
    await card.getByRole("slider", { name: hero.sliderLabel, exact: true }).fill(String(typed));
    await card.getByRole("link", { name: hero.calculator.label, exact: true }).click();
    await expect(page).toHaveURL((url) => url.pathname === hero.calculator.href && url.search === "" && url.hash === "");
    await expect(page.getByRole("spinbutton", { name: c.copy.billInputLabel, exact: true }).filter({ visible: true })).toHaveValue(String(rupees));
  });
}

test("home: one h1 in the server HTML, no console errors", async ({ page, request }) => {
  const html = await (await request.get("/")).text();
  expect(html.match(/<h1[\s>]/g)).toHaveLength(1);

  const errors: string[] = [];
  // Next link prefetches (_rsc) 404 for pages that are not built; in production only "/" ships. Same filter as scripts/shot.mjs.
  // Finding F2 in docs/qa/2026-11-23-tests.md: in this Windows preview build they 404 even for built pages.
  const prefetch = (s: string) => /_rsc=|__next\./.test(s);
  page.on("console", (m) => m.type() === "error" && !m.text().includes("status of 404") && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => r.status() >= 400 && !prefetch(r.url()) && errors.push(`${r.status()} ${r.url()}`));
  await page.goto("/", { waitUntil: "networkidle" });
  expect(errors).toEqual([]);
});

for (const [kind, path] of PAGES) {
  test(`one h1 in server HTML: ${kind}`, async ({ request }) => {
    const html = await (await request.get(path)).text();
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
  });
}
