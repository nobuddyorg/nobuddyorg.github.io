import { test, expect } from "@playwright/test";
import { tools, getCatalog } from "../src/app/tools/tools";

test.describe("homepage: hero, catalog and house rules", () => {
  test("states what the site is and offers one primary action", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.getByTestId("hero-heading")).toContainText(
      "mildly overengineered"
    );
    await expect(page.getByTestId("hero-subtitle")).toBeVisible();

    const cta = page.getByRole("link", { name: "Pick a Buddy" });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute("href", "#tools");
  });

  test("the catalog is on the home page itself, not a click away", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.locator("#tools article")).toHaveCount(tools.length);
    for (const group of getCatalog()) {
      await expect(
        page.getByRole("heading", { level: 2, name: group.title })
      ).toBeVisible();
    }
  });

  test("every icon in the hero tray jumps to that Buddy's card", async ({
    page,
  }) => {
    await page.goto("/");

    const tray = page.getByRole("navigation", { name: "All Buddies" });
    await expect(tray.getByRole("link")).toHaveCount(tools.length);

    const lastTool = tools[tools.length - 1];
    await tray.getByRole("link", { name: lastTool.name }).click();
    await expect(page).toHaveURL(new RegExp(`#${lastTool.slug}$`));
    await expect(page.locator(`#${lastTool.slug}`)).toBeInViewport();
  });

  test("shows the value proposition and the primary action on a phone", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");

    await expect(page.getByTestId("hero-subtitle")).toBeInViewport();
    await expect(
      page.getByRole("link", { name: "Pick a Buddy" })
    ).toBeInViewport();
  });

  test("renders the house rules", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: "House rules" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Still a hobby." })
    ).toBeVisible();
  });

  test("the header scrolls away with the page instead of staying fixed", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.locator("header")).not.toHaveCSS("position", "fixed");
    await expect(page.locator("footer")).not.toHaveCSS("position", "fixed");
  });
});
