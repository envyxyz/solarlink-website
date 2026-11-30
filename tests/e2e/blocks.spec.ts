import { expect, test } from "@playwright/test";

/* The steps roadmap and the free survey link (preview build). */
const PATH = "/services/residential-solar/";

test("steps roadmap: every stage is a list item with its own icon", async ({ page }) => {
  await page.goto(PATH);
  const road = page.locator("section#from-first-message-to-switch-on ol");
  await expect(road.locator(":scope > li")).toHaveCount(7);
  await expect(road.locator(".road-node svg.lucide-circle-dot")).toHaveCount(0);
});

test("free site survey value books it on WhatsApp", async ({ page }) => {
  await page.goto(PATH);
  const link = page.getByRole("link", { name: "Free: book the free site survey on WhatsApp" });
  await expect(link).toHaveAttribute("href", /^https:\/\/wa\.me\/92\d+\?text=.*survey/);
  await expect(link).toHaveAttribute("target", "_blank");
});
