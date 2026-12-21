import { test, expect } from "@playwright/test";
import { tools, hasOwnPage } from "../src/app/tools/tools";

const slugs = tools.filter(hasOwnPage).map((tool) => tool.slug);

test.describe("on a phone", () => {
  // An iPhone 13's screen, minus the browser's own bars.
  test.use({ viewport: { width: 390, height: 664 } });

  for (const slug of slugs) {
    test(`${slug}: the main button is on the first screen`, async ({ page }) => {
      await page.goto(`/tools/${slug}`);

      const button = page.locator("main .btn-primary").first();
      await expect(button).toBeInViewport({ ratio: 1 });
    });
  }
});

for (const slug of slugs) {
  test(`${slug}: "Good to know" bullets line up with their first line`, async ({
    page,
  }) => {
    await page.goto(`/tools/${slug}`);

    const offsets = await page
      .locator('[aria-labelledby="notes-heading"] li')
      .evaluateAll((items) =>
        items.map((item) => {
          const [bullet, text] = item.children;
          const range = document.createRange();
          range.selectNodeContents(text);
          const line = range.getClientRects()[0];
          const dot = bullet.getBoundingClientRect();
          return Math.abs(
            line.top + line.height / 2 - (dot.top + dot.height / 2)
          );
        })
      );

    expect(offsets.length).toBeGreaterThan(0);
    for (const offset of offsets) expect(offset).toBeLessThan(3);
  });

  test(`${slug}: feature pictures don't double the card's outline`, async ({
    page,
  }) => {
    await page.goto(`/tools/${slug}`);

    const borders = await page
      .locator('[aria-labelledby="features-heading"] article :is(img, video)')
      .evaluateAll((pictures) =>
        pictures.map((picture) => getComputedStyle(picture).borderWidth)
      );

    expect(borders.length).toBeGreaterThan(0);
    for (const border of borders) expect(border).toBe("0px 0px 2px");
  });
}
