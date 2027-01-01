import { test, expect } from "@playwright/test";
import { tools } from "../src/app/tools/tools";

const firstTool = tools[0];
const lastTool = tools[tools.length - 1];

test.describe("mobile viewport: nav and tool list stay usable", () => {
  test("header nav links are visible", async ({ page }) => {
    await page.goto("/");

    const nav = page.getByRole("navigation").first();
    await expect(nav.getByRole("link", { name: "Tools" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "About" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "GitHub" })).toBeVisible();
  });

  test("every tool card is reachable by scrolling", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator(`#${firstTool.slug}`)).toBeAttached();

    const lastCard = page.locator(`#${lastTool.slug}`);
    await lastCard.scrollIntoViewIfNeeded();
    await expect(lastCard).toBeInViewport();
    await expect(lastCard.getByRole("link")).toHaveCount(1);
  });

  test("small cards keep the logo beside the name, not on a row of its own", async ({
    page,
  }) => {
    await page.goto("/");

    for (const tool of tools.filter((t) => t.status !== "ready")) {
      const card = page.locator(`#${tool.slug}`);
      const icon = await card.locator("img").first().boundingBox();
      const name = await card.locator("h3").boundingBox();
      expect(icon).not.toBeNull();
      expect(name).not.toBeNull();
      // Side by side: the icon starts left of the name and the two
      // overlap vertically.
      expect(icon!.x + icon!.width).toBeLessThanOrEqual(name!.x);
      expect(icon!.y).toBeLessThan(name!.y + name!.height);
      expect(icon!.y + icon!.height).toBeGreaterThan(name!.y);
    }
  });
});
