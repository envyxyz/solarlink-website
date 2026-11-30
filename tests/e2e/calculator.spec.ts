import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { calculatorContent as c } from "../../src/content/calculator";
import { ui } from "../../src/content/ui";
import { defaultCalcState, estimateConstants } from "../../src/lib/calc/config";
import { estimate } from "../../src/lib/calc/estimate";
import type { ApplianceDef, ApplianceId, CalcState, CityId, ImageRef, ProjectConfig, ProjectType } from "../../src/lib/calc/types";
import { outletWhatsApp } from "../../src/lib/links";
import { fill } from "../../src/lib/sizing";
import { fmt } from "../../src/lib/tools/common";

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
const caption = (page: Page, project: string, mode: keyof typeof c.copy.modeWord = "bill") =>
  page.getByText(fill(c.copy.caption, { project, mode: c.copy.modeWord[mode] }), { exact: true }).filter({ visible: true });
// Pictures are optional in content. A project shows cut-outs once it has an empty room and slots, else the full-room render.
const hasCutOuts = (p: ProjectConfig) => p.room !== null && p.slots.length > 0;
const roomPicture = (p: ProjectConfig) => (hasCutOuts(p) ? p.room : p.roomFull);
// The AC to add: the one the room has a cut-out for, else the 1.5 ton one (it only counts in the numbers).
const roomAc = (id: ProjectType): ApplianceId => projectOf(id).slots.find((s) => s.appliance.startsWith("ac-"))?.appliance ?? "ac-15";

// Opacity of the image with this alt, multiplied up the tree (crossfades animate opacity on a parent too). 0 when not mounted.
const effectiveOpacity = (page: Page, alt: string) =>
  page.getByRole("img", { name: alt, exact: true }).evaluateAll((els) => {
    const el = els[0];
    if (!el) return 0;
    let o = 1;
    for (let n: Element | null = el; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
    return o;
  });

// A shipped picture is fully shown, or fully hidden. A null picture has nothing to wait for (the image test covers it).
async function expectShown(page: Page, picture: ImageRef | null, shown = true) {
  if (!picture) return;
  const opacity = expect.poll(() => effectiveOpacity(page, picture.alt));
  if (shown) await opacity.toBeGreaterThan(0.99);
  else await opacity.toBeLessThan(0.01);
}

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

for (const [width, height] of [[1440, 900], [1280, 720]] as const) {
  test(`desktop ${width}x${height}: the left column is whole under the header and only the options move`, async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width, height } });
    await open(page);
    const column = labelled(page, c.aria.stage);
    const header = await boxOf(page.locator('nav[data-variant="bar"]'));
    for (const y of [0, 500]) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(300);
      const box = await boxOf(column);
      expect(box.x).toBe(0);
      expect(Math.abs(box.y - header.height)).toBeLessThanOrEqual(1);
      expect(box.y + box.height).toBeLessThanOrEqual(height + 1);
      // Nothing inside the column is cut off or needs its own scroll.
      expect(await column.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(1);
    }
    const options = await boxOf(labelled(page, c.aria.options));
    const client = await page.evaluate(() => document.documentElement.clientWidth);
    expect(Math.abs(options.x + options.width - client)).toBeLessThanOrEqual(1);
    expect(options.y).toBeLessThan(0); // it scrolled with the page
    await page.close();
  });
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

    test("the page is only the header and the calculator", async ({ page }) => {
      await open(page);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("main")).toHaveCount(1);
      await expect(page.locator('a[href="#main"]')).toHaveCount(1);
      await expect(page.locator("footer")).toHaveCount(0);
      await expect(page.getByRole("navigation", { name: ui.breadcrumb.label, exact: true })).toHaveCount(0);
      await expect(page.locator(".quote-dock")).toHaveCount(0);
      // Everything in main is the calculator, apart from the h1.
      expect(await page.locator("main > :not(h1):not(script):not([data-calc-app])").count()).toBe(0);

      const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).join("");
      expect(ld).toContain("BreadcrumbList");
      expect(ld).not.toContain("FAQPage");
    });

    test("the header is a full-width bar fixed at the top, before and after scrolling", async ({ page }) => {
      await open(page);
      const header = page.locator('nav[data-variant="bar"]');
      const client = await page.evaluate(() => document.documentElement.clientWidth);
      const before = await boxOf(header);
      expect(before.x).toBe(0);
      expect(before.y).toBe(0);
      expect(before.width).toBe(client);
      await page.evaluate(() => window.scrollTo(0, 600));
      await page.waitForTimeout(700); // longer than the island transition it must not have
      expect(await boxOf(header)).toEqual(before);
      await expect(header).not.toHaveAttribute("data-small");
      const stage = await boxOf(labelled(page, c.aria.stage));
      expect(stage.y).toBeGreaterThanOrEqual(before.height - 1); // not hidden behind the header
    });

    test("project cards have no image, and no picture request or <img> points at a missing file", async ({ page }) => {
      const failed: string[] = [];
      page.on("response", (r) => {
        if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
      });
      await open(page);
      await expect(page.locator("[data-calc-app] label img")).toHaveCount(0);
      for (const p of c.projects) await expect(page.getByText(p.description, { exact: true })).toBeVisible();

      for (const mode of ["bill", "appliances"] as const) {
        await choice(page, modeName(mode)).click();
        for (const p of c.projects) {
          await choice(page, p.label).click();
          await expect(caption(page, p.label, mode)).toBeVisible();
          await expectShown(page, mode === "bill" ? p.outside : roomPicture(p));
        }
      }
      await page.waitForLoadState("networkidle");
      expect(failed).toEqual([]);

      const shipped = c.projects.flatMap((p) => [p.outside, roomPicture(p), ...(hasCutOuts(p) ? p.slots.map((s) => s.image) : [])]);
      const stems = new Set(shipped.flatMap((i) => (i ? [`${i.stem}.webp`] : [])));
      const sources = await page.locator("[data-calc-app] img").evaluateAll((els) => els.map((el) => el.getAttribute("src") ?? ""));
      expect(sources.filter((src) => !stems.has(src))).toEqual([]);
    });

    test("each project type changes the image and the caption", async ({ page }) => {
      await open(page);
      for (const p of c.projects) {
        await choice(page, p.label).click();
        await expect(caption(page, p.label)).toBeVisible();
        await expectShown(page, p.outside);
        for (const other of c.projects) {
          if (other.id === p.id) continue;
          await expectShown(page, other.outside, false);
        }
      }
    });

    test("project scroller moves with the arrow keys", async ({ page }) => {
      await open(page);
      const [first, second] = c.projects;
      await radio(page, first.label).focus();
      await page.keyboard.press("ArrowRight");
      await expect(caption(page, second.label)).toBeVisible();
      await expectShown(page, second.outside);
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
      await expect(tiles).toContainText(c.copy.tiles.saving);
      await expect(tiles).toContainText(grouped(r.saving.month));
      // "~" on the visible figure only; the screen-reader copy is the plain amount.
      const savingFigure = tiles.locator("p.tabular").first();
      await expect(savingFigure.locator(":scope > [aria-hidden]")).toContainText("~");
      await expect(savingFigure.locator(".sr-only")).not.toContainText("~");
      await expect(tiles).toContainText(grouped(r.units.month));
      await expect(tiles).toContainText(`${r.kw}`);
      await expect(tiles).toContainText(fill(r.panels === 1 ? c.copy.tileUnits.panelOne : c.copy.tileUnits.panelMany, { n: r.panels }));

      await choice(page, c.copy.periods.year).click();
      await expect(tiles).toContainText(grouped(r.units.year));
      await expect(tiles).toContainText(grouped(r.saving.year));
    });

    test("by appliances: the room shows, and with cut-outs a second AC shows the 2 badge", async ({ page }) => {
      await open(page);
      const home = projectOf("home");
      const acId = roomAc("home");
      const ac = applianceOf(acId);
      // Only an appliance with a cut-out gets a badge; the full-room stand-in has none.
      const badges = hasCutOuts(home) && home.slots.some((s) => s.appliance === acId) ? 1 : 0;

      await choice(page, modeName("appliances")).click();
      await expect(caption(page, home.label, "appliances")).toBeVisible();
      await expectShown(page, roomPicture(home));
      await expectShown(page, home.outside, false);

      await addOneButton(page, acId).click();
      await expect(quantityBadge(page, 2)).toHaveCount(0);
      await addOneButton(page, acId).click();
      await expect(quantityBadge(page, 2)).toHaveCount(badges);
      await expect(labelled(page, c.aria.applianceList)).toContainText(ac.name);
    });

    test("by appliances: Clear zeroes every row and the result, stays after a mode switch and reload", async ({ page }) => {
      await open(page);
      await choice(page, modeName("appliances")).click();
      const acId = roomAc("home");
      await addOneButton(page, acId).click();
      await addOneButton(page, acId).click();

      const clear = page.getByRole("button", { name: c.aria.clearAppliances, exact: true });
      await expect(clear).toHaveText(c.copy.clearAppliances);
      await expect(page.getByRole("heading", { name: c.copy.appliancesLabel, exact: true }).getByRole("button")).toHaveCount(0);
      // The target is 44px (the hit area is a pseudo-element, so probe above and below the text) and the heading fits beside it.
      const box = await boxOf(clear);
      expect(box.width).toBeGreaterThanOrEqual(MIN_TARGET);
      const hit = await clear.evaluate((el, half) => {
        el.scrollIntoView({ block: "center" });
        const r = el.getBoundingClientRect();
        const x = r.left + r.width / 2;
        const y = r.top + r.height / 2;
        return [y - half, y + half].every((at) => document.elementFromPoint(x, at) === el);
      }, MIN_TARGET / 2 - 1);
      expect(hit).toBe(true);
      await clear.click();

      const list = labelled(page, c.aria.applianceList);
      const expectCleared = async () => {
        await expect(list.locator('[data-qty="0"]')).toHaveCount(c.appliances.length);
        expect(await list.getByRole("spinbutton").evaluateAll((els) => els.filter((el) => (el as HTMLInputElement).value !== "0").length)).toBe(0);
        const href = (await summaryLink(page).getAttribute("href")) ?? "";
        expect(new URL(href, page.url()).searchParams.get("text") ?? "").toContain(c.whatsapp.noAppliances);
        await expect(quantityBadge(page, 2)).toHaveCount(0);
        const tiles = labelled(page, c.aria.resultTiles);
        if (width >= 1024) {
          await expect(tiles).toContainText(fill(c.copy.tileUnits.panelMany, { n: 0 }));
          await expect(tiles.locator("p.tabular").first().locator(".sr-only")).toHaveText(/\D0$/);
        }
      };
      await expectCleared();

      await choice(page, modeName("bill")).click();
      await choice(page, modeName("appliances")).click();
      await expectCleared();
      await page.reload({ waitUntil: "networkidle" });
      await expectCleared();

      await addOneButton(page, acId).click();
      await expect(list.locator(`[data-id="${acId}"]`)).toHaveAttribute("data-qty", "1");
    });

    test("system cards: both carry a battery line, and selecting changes neither height", async ({ page }) => {
      await open(page);
      const kwh = estimate({ ...defaultCalcState(), system: "hybrid" }, estimateConstants()).batteryKwh ?? 0;
      const card = (id: string) => page.locator(`label[data-system="${id}"]`);
      await expect(card("on-grid")).toContainText(c.copy.noBatteryLine);
      // Shown while on-grid is still the choice.
      await expect(card("hybrid")).toContainText(fill(c.copy.batteryLine, { kwh: fmt(kwh, 1) }));
      const heights = async () => [(await boxOf(card("on-grid"))).height, (await boxOf(card("hybrid"))).height];
      const before = await heights();
      expect(before[0]).toBe(before[1]);
      for (const system of [c.copy.systems[1], c.copy.systems[0]]) {
        await card(system.id).click();
        await expect(card(system.id).getByRole("radio")).toBeChecked();
        expect(await heights()).toEqual(before);
        await expect(card("on-grid")).toContainText(c.copy.noBatteryLine);
        await expect(card("hybrid")).toContainText(fill(c.copy.batteryLine, { kwh: fmt(kwh, 1) }));
      }
    });

    test("selected cards: one 1px accent border, a tint and a bolder title, no tick", async ({ page }) => {
      await open(page);
      const [first, second] = c.projects;
      const cards = [
        [choice(page, first.label), choice(page, second.label), first.label, second.label],
        [page.locator('label[data-system="on-grid"]'), page.locator('label[data-system="hybrid"]'), c.copy.systems[0].title, c.copy.systems[1].title],
      ] as const;
      for (const [on, off, onTitle, offTitle] of cards) {
        const look = (loc: Locator, title: string) =>
          loc.evaluate((el, text) => {
            const s = getComputedStyle(el);
            const name = [...el.querySelectorAll("span")].find((n) => n.textContent === text);
            return { width: s.borderTopWidth, border: s.borderTopColor, fill: s.backgroundColor, outline: s.outlineStyle, weight: Number(name ? getComputedStyle(name).fontWeight : 0) };
          }, title);
        const a = await look(on, onTitle);
        const b = await look(off, offTitle);
        expect([a.width, b.width]).toEqual(["1px", "1px"]);
        expect(b.border).toBe("rgba(0, 0, 0, 0)");
        expect(a.border).not.toBe(b.border);
        expect(a.fill).not.toBe(b.fill);
        expect(a.weight).toBeGreaterThan(b.weight);
        expect(a.outline).toBe("none");
        await expect(on.locator("svg")).toHaveCount(0);
      }
      // Keyboard focus still draws a ring.
      await radio(page, first.label).focus();
      await page.keyboard.press("ArrowRight");
      await expect.poll(() => choice(page, second.label).evaluate((el) => getComputedStyle(el).outlineStyle)).toBe("solid");
    });

    test("by appliances: each row shows day and night hours beside the quantity, aligned, 44px", async ({ page }) => {
      await open(page);
      await choice(page, modeName("appliances")).click();
      const list = labelled(page, c.aria.applianceList);
      await expect(list.locator("details")).toHaveCount(0);
      await expect(list.getByRole("spinbutton")).toHaveCount(c.appliances.length * 2);
      const lefts = new Set<string>();
      for (const def of c.appliances) {
        const row = list.locator(`[data-id="${def.id}"]`);
        const plus = await boxOf(addOneButton(page, def.id));
        const xs: number[] = [Math.round(plus.x)];
        for (const [label, hours] of [[c.copy.dayHoursLabel, def.day], [c.copy.nightHoursLabel, def.night]] as const) {
          const field = row.getByRole("spinbutton", { name: fill(c.copy.hoursName, { label, name: def.name }), exact: true });
          await expect(field).toBeVisible();
          await expect(field).toHaveValue(String(hours));
          await expect(row.getByText(label, { exact: true })).toBeVisible();
          const box = await boxOf(field);
          expect(box.width).toBeGreaterThanOrEqual(MIN_TARGET);
          expect(box.height).toBeGreaterThanOrEqual(MIN_TARGET);
          expect(Math.abs(box.y - plus.y)).toBeLessThanOrEqual(1); // same line as the stepper
          xs.push(Math.round(box.x));
        }
        lefts.add(xs.join(","));
      }
      expect(lefts.size).toBe(1); // columns line up
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

      // Editing one side leaves the other alone.
      const def = c.appliances[0];
      const field = (label: string) => page.getByRole("spinbutton", { name: fill(c.copy.hoursName, { label, name: def.name }), exact: true });
      await field(c.copy.dayHoursLabel).fill("3.5");
      await field(c.copy.dayHoursLabel).press("Tab");
      await expect(field(c.copy.dayHoursLabel)).toHaveValue("3.5");
      await expect(field(c.copy.nightHoursLabel)).toHaveValue(String(def.night));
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
        await expect(caption(page, projectOf("home").label, "appliances")).toBeVisible();
        if (hasCutOuts(projectOf("home"))) await expect(labelled(page, c.aria.roomScene)).toBeAttached();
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
        await expect(caption(page, projectOf("home").label, "appliances")).toBeVisible();
        await expectShown(page, roomPicture(projectOf("home")));

        await choice(page, projectOf("shop").label).click();
        durations.push(...(await sample()));
        // An appliance the shop room shows, so a cut-out (once there is one) animates too.
        await addOneButton(page, roomAc("shop")).click();
        durations.push(...(await sample()));

        expect(durations.every((d) => d <= REDUCED_MAX_MS)).toBe(true);
      });
    });
  });
}
