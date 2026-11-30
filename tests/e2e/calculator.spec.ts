import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { calculatorContent as c } from "../../src/content/calculator";
import { defaultCalcState, estimateConstants } from "../../src/lib/calc/config";
import { estimate } from "../../src/lib/calc/estimate";
import type { ApplianceDef, ApplianceId, CalcState, CityId, ProjectConfig, ProjectType } from "../../src/lib/calc/types";
import { outletWhatsApp } from "../../src/lib/links";
import { fill } from "../../src/lib/sizing";

// /solar-calculator/ flows. Copy, names, cities and numbers come from src/content/calculator.ts; controls are found by role or label.
const PATH = "/solar-calculator/";
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const WIDTHS = [390, 1440] as const;
const MIN_TARGET = 44;
const REDUCED_MAX_MS = 150;

const grouped = (n: number) => n.toLocaleString("en-US");

const projectOf = (id: ProjectType): ProjectConfig => {
  const found = c.projects.find((p) => p.id === id);
  if (!found) throw new Error(`No project ${id} in content`);
  return found;
};
const applianceOf = (id: ApplianceId): ApplianceDef => {
  const found = c.appliances.find((a) => a.id === id);
  if (!found) throw new Error(`No appliance ${id} in content`);
  return found;
};
const cityOf = (id: CityId) => {
  const found = c.cities.find((city) => city.id === id);
  if (!found) throw new Error(`No city ${id} in content`);
  return found;
};

// The shell renders a compact strip (phones) and a full stage (desktop) and hides one with CSS: take the one on screen.
const labelled = (page: Page, name: string): Locator => page.getByLabel(name, { exact: true }).filter({ visible: true }).first();
const radio = (page: Page, name: string): Locator => page.getByRole("radio", { name, exact: true });
// Scroller, mode and period controls may be radios or buttons. A radio is visually hidden inside its label, so the label
// is what a visitor clicks and what must be 44px; a button is its own target.
const choice = (page: Page, name: string): Locator =>
  page.locator("label").filter({ has: radio(page, name) }).or(page.getByRole("button", { name, exact: true }));
const billField = (page: Page) => page.getByRole("spinbutton", { name: c.copy.billInputLabel, exact: true });
const billSlider = (page: Page) => page.getByRole("slider", { name: c.aria.billSlider, exact: true });
const citySelect = (page: Page) => page.getByRole("combobox", { name: c.copy.cityLabel, exact: true });
const addOneButton = (page: Page, id: ApplianceId) =>
  page.getByRole("button", { name: fill(c.copy.addOne, { name: applianceOf(id).name }), exact: true });
const summaryLink = (page: Page) => page.getByRole("link", { name: c.copy.summaryButton, exact: true });
const quantityBadge = (page: Page, n: number) => {
  const label = fill(c.copy.quantityBadge, { n });
  return page.getByText(label, { exact: true }).or(page.getByLabel(label, { exact: true })).filter({ visible: true });
};
// The stage caption pill ("Home, by bill") on the stage that is on screen.
const caption = (page: Page, project: string) =>
  page.getByText(fill(c.copy.caption, { project, mode: c.copy.modeWord.bill }), { exact: true }).filter({ visible: true });
const roomAc =(id: ProjectType): ApplianceId => {
  const slot = projectOf(id).slots.find((s) => s.appliance.startsWith("ac-"));
  if (!slot) throw new Error(`The ${id} room shows no AC`);
  return slot.appliance;
};

// Opacity of the image with this alt, multiplied up the tree (crossfades animate opacity on a parent too). 0 when not mounted.
const effectiveOpacity = (page: Page, alt: string) =>
  page.getByRole("img", { name: alt, exact: true }).evaluateAll((els) => {
    const el = els[0];
    if (!el) return 0;
    let o = 1;
    for (let n: Element | null = el; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
    return o;
  });

const boxOf = async (loc: Locator) => {
  const box = await loc.boundingBox();
  if (!box) throw new Error("Element has no box");
  return box;
};

async function open(page: Page) {
  await page.goto(PATH, { waitUntil: "networkidle" });
  await expect(labelled(page, c.aria.options)).toBeVisible();
  // Hydrated: the scroller's "next" arrow is shown by an effect, so it is visible only once the island runs.
  await expect(page.getByRole("button", { name: c.copy.scrollNext, exact: true })).toBeVisible();
}

async function expectNoAxeViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
}

for (const width of WIDTHS) {
  const height = width > 500 ? 900 : 844;
  // SegmentedControl shows (and names) an option's short label under 40rem.
  const modeName = (m: keyof typeof c.copy.modes) => (width < 640 ? (c.copy.modes[m].short ?? c.copy.modes[m].label) : c.copy.modes[m].label);

  test.describe(`calculator at ${width}px`, () => {
    test.use({ viewport: { width, height } });

    test("layout: stage and options placed by width, no horizontal scroll", async ({ page }) => {
      await open(page);
      const stage = await boxOf(labelled(page, c.aria.stage));
      const options = await boxOf(labelled(page, c.aria.options));
      if (width >= 1024) expect(stage.x).toBeLessThan(options.x);
      else expect(stage.y).toBeLessThan(options.y);

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test("layout: result figures fit their tiles and the stage stays on screen while the options scroll", async ({ page }) => {
      await open(page);
      // Largest figures: the top bill of the biggest project, per year.
      const big = [...c.projects].sort((a, b) => b.bill.max - a.bill.max)[0];
      await choice(page, big.label).click();
      await billField(page).fill(String(big.bill.max));
      await billField(page).press("Tab");
      await choice(page, c.copy.periods.year).click();
      await page.waitForTimeout(600); // let the digits finish rolling
      const spill = await page.evaluate(() =>
        [...document.querySelectorAll("[data-variant] .tabular")]
          .filter((el) => (el as HTMLElement).offsetParent !== null)
          .map((el) => el.scrollWidth - el.clientWidth)
          .filter((d) => d > 1),
      );
      expect(spill).toEqual([]);

      // Sticky: with the long appliance list, scrolled 400px into the options, the stage is still inside the window.
      await choice(page, modeName("appliances")).click();
      await labelled(page, c.aria.options).evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + 400));
      await page.waitForTimeout(300);
      const stage = await boxOf(labelled(page, c.aria.stage));
      expect(stage.y).toBeGreaterThanOrEqual(0);
      expect(stage.y + stage.height).toBeLessThanOrEqual(height);
    });

    test("targets: options buttons, period toggle and summary link are at least 44px", async ({ page }) => {
      await open(page);
      const targets = page.getByLabel(c.aria.options, { exact: true }).first().getByRole("button");
      const extra = [choice(page, c.copy.periods.day), choice(page, c.copy.periods.month), choice(page, c.copy.periods.year), summaryLink(page)];
      const all: Locator[] = [];
      for (let i = 0; i < (await targets.count()); i++) all.push(targets.nth(i));
      all.push(...extra);
      for (const loc of all) {
        const box = await boxOf(loc);
        expect(box.width).toBeGreaterThanOrEqual(MIN_TARGET);
        expect(box.height).toBeGreaterThanOrEqual(MIN_TARGET);
      }
    });

    test("each project type changes the image and the caption", async ({ page }) => {
      await open(page);
      for (const p of c.projects) {
        await choice(page, p.label).click();
        await expect(caption(page, p.label)).toBeVisible();
        await expect.poll(() => effectiveOpacity(page, p.outside.alt)).toBeGreaterThan(0.99);
        for (const other of c.projects) {
          if (other.id === p.id) continue;
          await expect.poll(() => effectiveOpacity(page, other.outside.alt)).toBeLessThan(0.01);
        }
      }
    });

    test("project scroller moves with the arrow keys", async ({ page }) => {
      await open(page);
      const [first, second] = c.projects;
      await radio(page, first.label).focus();
      await page.keyboard.press("ArrowRight");
      await expect(caption(page, second.label)).toBeVisible();
      await expect.poll(() => effectiveOpacity(page, second.outside.alt)).toBeGreaterThan(0.99);
    });

    test("by bill: the bill updates the tiles and matches estimate()", async ({ page }) => {
      await open(page);
      const bill = 60000;
      const state: CalcState = { ...defaultCalcState(), project: "home", mode: "bill", bill, period: "month" };
      const r = estimate(state, estimateConstants());

      await billField(page).fill(String(bill));
      await billField(page).press("Tab");
      await expect(billSlider(page)).toHaveValue(String(bill));

      const tiles = labelled(page, c.aria.resultTiles);
      await expect(tiles).toContainText(c.copy.estimateTag);
      await expect(tiles).toContainText(grouped(r.saving.month));
      await expect(tiles).toContainText(grouped(r.units.month));
      await expect(tiles).toContainText(`${r.kw}`);
      await expect(tiles).toContainText(fill(r.panels === 1 ? c.copy.tileUnits.panelOne : c.copy.tileUnits.panelMany, { n: r.panels }));

      await choice(page, c.copy.periods.year).click();
      await expect(tiles).toContainText(grouped(r.units.year));
      await expect(tiles).toContainText(grouped(r.saving.year));
    });

    test("by appliances: one AC then a second shows the 2 badge and the room", async ({ page }) => {
      await open(page);
      // The AC the home room picture shows (only an appliance with a room slot gets a cut-out and a badge).
      const acId = roomAc("home");
      const ac = applianceOf(acId);
      const room = projectOf("home").room;
      const outside = projectOf("home").outside;

      await choice(page, modeName("appliances")).click();
      await expect.poll(() => effectiveOpacity(page, room.alt)).toBeGreaterThan(0.99);
      await expect.poll(() => effectiveOpacity(page, outside.alt)).toBeLessThan(0.01);

      await addOneButton(page, acId).click();
      await expect(quantityBadge(page, 2)).toHaveCount(0);
      await addOneButton(page, acId).click();
      await expect(quantityBadge(page, 2)).toBeVisible();
      await expect(labelled(page, c.aria.applianceList)).toContainText(ac.name);
    });

    test("summary: wa.me goes to the mapped outlet and the text lists type, city, mode, inputs and results", async ({ page }) => {
      await open(page);
      const project = projectOf("home");
      const city = cityOf("faisalabad"); // maps to the Sargodha outlet, not the default Lahore one
      const ac = applianceOf("ac-1");
      const state: CalcState = { ...defaultCalcState(), project: project.id, city: city.id, mode: "appliances", period: "month" };
      state.appliances[ac.id] = { ...state.appliances[ac.id], qty: 2 };
      const r = estimate(state, estimateConstants());

      await citySelect(page).selectOption({ value: city.id });
      await choice(page, modeName("appliances")).click();
      await addOneButton(page, "ac-1").click();
      await addOneButton(page, "ac-1").click();

      const href = await summaryLink(page).getAttribute("href");
      expect(href).not.toBeNull();
      const url = new URL(href ?? "", page.url());
      const text = url.searchParams.get("text") ?? "";

      const expectedBase = outletWhatsApp(city.outlet, "")?.split("?")[0] ?? null;
      if (expectedBase) expect(`${url.origin}${url.pathname}`).toBe(expectedBase);
      else expect(url.href.startsWith("https://wa.me/")).toBe(false);

      expect(text).toContain(project.label);
      expect(text).toContain(city.name);
      expect(text).toContain(city.company);
      expect(text).toContain(c.copy.modeWord.appliances);
      expect(text).toContain(fill(c.whatsapp.applianceItem, { qty: 2, name: ac.name, watts: grouped(ac.watts), hours: ac.day + ac.night }));
      expect(text).toContain(c.copy.systems[0].title);
      expect(text).toContain(`${r.kw}`);
      expect(text).toContain(grouped(r.units.month));
      expect(text).toContain(grouped(r.saving.month));
      expect(text).toContain(c.copy.periodNouns.month);

      await expect(page.getByText(c.copy.disclaimer, { exact: true })).toBeVisible();
    });

    test(`axe, light and dark, by bill and by appliances at ${width}px`, async ({ page }) => {
      for (const scheme of ["light", "dark"] as const) {
        await page.emulateMedia({ colorScheme: scheme });
        await open(page);
        await expectNoAxeViolations(page);
        await choice(page, modeName("appliances")).click();
        await expect(labelled(page, c.aria.roomScene)).toBeAttached();
        await expectNoAxeViolations(page);
      }
    });

    test.describe("reduced motion", () => {
      test.use({ reducedMotion: "reduce" });

      test("every transition is a short crossfade", async ({ page }) => {
        await open(page);
        const durations: number[] = [];
        const sample = () =>
          page.evaluate(() =>
            document.getAnimations().map((a) => a.effect?.getComputedTiming().duration).filter((d): d is number => typeof d === "number"),
          );

        await choice(page, modeName("appliances")).click();
        durations.push(...(await sample()));
        await expect.poll(() => effectiveOpacity(page, projectOf("home").room.alt)).toBeGreaterThan(0.99);

        await choice(page, projectOf("shop").label).click();
        durations.push(...(await sample()));
        // An appliance the shop room shows, so a cut-out animates too.
        await addOneButton(page, roomAc("shop")).click();
        durations.push(...(await sample()));

        expect(durations.every((d) => d <= REDUCED_MAX_MS)).toBe(true);
      });
    });
  });
}
