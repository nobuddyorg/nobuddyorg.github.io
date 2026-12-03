import { test, expect } from "@playwright/test";
import { tools, hasOwnPage } from "../src/app/tools/tools";

const readyTools = tools.filter(hasOwnPage);
const paths = ["/", "/about", ...readyTools.map((t) => `/tools/${t.slug}`)];

test("every page ships a unique <title>", async ({ page }) => {
  const titles = new Set<string>();

  for (const path of paths) {
    await page.goto(path);
    const title = await page.title();
    expect(titles.has(title), `duplicate title "${title}" for ${path}`).toBe(
      false
    );
    titles.add(title);
  }
});

test("the homepage declares the WebSite entity and the catalog's CollectionPage", async ({
  page,
}) => {
  await page.goto("/");
  const blocks = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  const types = blocks.map((block) => JSON.parse(block)["@type"]);

  expect(types).toEqual(["WebSite", "CollectionPage"]);

  const catalog = JSON.parse(blocks[1]);
  expect(catalog.mainEntity.itemListElement).toHaveLength(readyTools.length);
});
