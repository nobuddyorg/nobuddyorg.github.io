import { test, expect } from "@playwright/test";
import { tools, hasOwnPage } from "../src/app/tools/tools";

const slugs = tools.filter(hasOwnPage).map((tool) => tool.slug);

test("ridemergebuddy: the Discontinued notice comes before the button", async ({
  page,
}) => {
  await page.goto("/tools/ridemergebuddy");

  const notice = await page.getByText("Discontinued:").boundingBox();
  const button = await page.locator("main .btn-primary").first().boundingBox();
  expect(notice!.y).toBeLessThan(button!.y);
});

for (const slug of slugs) {
  test(`${slug}: "Good to know" bullets line up with their first line`, async ({
    page,
  }) => {
    await page.goto(`/tools/${slug}`);

    await page.getByRole("heading", { name: "Good to know" }).click();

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

  test(`${slug}: setup, limits and stack start folded and open on a click; the rest is visible`, async ({
    page,
  }) => {
    await page.goto(`/tools/${slug}`);

    const folded = page.locator("main details");
    const titles = await folded.locator("summary h2").allTextContents();
    expect(["Get started", "Good to know", "Tech stack"]).toEqual(
      expect.arrayContaining(titles)
    );
    expect(titles).toContain("Tech stack");

    for (const title of titles) {
      const section = page.getByRole("region", { name: title });
      const content = section.locator("details > div");
      await expect(content).toBeHidden();
      await section.locator("summary").click();
      await expect(content).toBeVisible();
    }

    await expect(
      page.locator('[aria-labelledby="highlights-heading"] li').first()
    ).toBeVisible();
  });
}
