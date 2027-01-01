import { test, expect } from "@playwright/test";

test.describe("prefers-reduced-motion", () => {
  test("in-page jumps scroll smoothly by default", async ({ page }) => {
    await page.goto("/");

    const scrollBehavior = await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior
    );
    expect(scrollBehavior).toBe("smooth");
  });

  test("in-page jumps are instant under reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    const scrollBehavior = await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior
    );
    expect(scrollBehavior).toBe("auto");
  });

  test("buttons and tray tiles don't move on hover under reduced motion", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/tools/bikebuddy");

    const button = page.locator("main .btn-primary").first();
    await button.hover();
    await expect(button).toHaveCSS("transform", "none");

    await page.goto("/");

    const tile = page
      .getByRole("navigation", { name: "All Buddies" })
      .getByRole("link")
      .first();
    await tile.hover();
    await expect(tile).toHaveCSS("transform", "none");
  });
});
