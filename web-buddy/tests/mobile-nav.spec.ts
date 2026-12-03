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
    await page.goto("/tools");

    await expect(page.locator(`#${firstTool.slug}`)).toBeVisible();

    const lastCard = page.locator(`#${lastTool.slug}`);
    await lastCard.scrollIntoViewIfNeeded();
    await expect(lastCard).toBeInViewport();
    await expect(lastCard.getByRole("link")).toHaveCount(1);
  });
});
