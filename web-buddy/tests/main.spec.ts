import { test, expect } from "@playwright/test";
import {
  tools,
  getCatalogEntries,
  platformLabel,
} from "../src/app/tools/tools";

const readyTools = tools.filter((t) => t.status === "ready");
const comingSoonTools = tools.filter((t) => t.status === "coming_soon");
const discontinuedTools = tools.filter((t) => t.status === "discontinued");
const firstReadyTool = getCatalogEntries()[0].tool;

test.describe("NoBuddy catalog - cards section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("hero-heading")).toBeVisible();
    await expect(page.locator("#tools article")).toHaveCount(tools.length);
  });

  test(`has exactly ${readyTools.length} ready card(s) in #tools`, async ({
    page,
  }) => {
    const readyCards = page.getByTestId("ready");
    await expect(readyCards).toHaveCount(readyTools.length);
    await expect(readyCards.first()).toBeVisible();
  });

  test("every ready card is one link to its details page, with a picture and a status tag", async ({
    page,
  }) => {
    for (const tool of readyTools) {
      const card = page.locator(`#${tool.slug}`);
      const link = card.getByRole("link");
      await expect(link).toHaveCount(1);
      await expect(link).toHaveAccessibleName(tool.name);
      await expect(link).toHaveAttribute("href", `/tools/${tool.slug}`);
      await expect(card.getByRole("img", { name: tool.shot!.alt })).toHaveCount(
        1
      );
      await expect(card).toContainText(platformLabel(tool));
    }
  });

  test("coming-soon cards link out to their GitHub repo, not an internal route", async ({
    page,
  }) => {
    const comingSoonCards = page.getByTestId("coming_soon");
    await expect(comingSoonCards).toHaveCount(comingSoonTools.length);

    test.skip(comingSoonTools.length === 0, "no coming-soon tools");

    const firstComingSoon = comingSoonTools[0];
    const links = page.locator(`#${firstComingSoon.slug}`).getByRole("link");
    await expect(links).toHaveCount(1);
    await expect(links).toHaveAttribute("href", firstComingSoon.github);
    await expect(links).toHaveAttribute("target", "_blank");
  });

  test("discontinued cards link to their own tool page, not GitHub", async ({
    page,
  }) => {
    const discontinuedCards = page.getByTestId("discontinued");
    await expect(discontinuedCards).toHaveCount(discontinuedTools.length);

    test.skip(discontinuedTools.length === 0, "no discontinued tools");

    const firstDiscontinued = discontinuedTools[0];
    const links = page.locator(`#${firstDiscontinued.slug}`).getByRole("link");
    await expect(links).toHaveCount(1);
    await expect(links).toHaveAttribute(
      "href",
      `/tools/${firstDiscontinued.slug}`
    );
  });

  test("a tap anywhere on a large card opens the details page", async ({
    page,
  }) => {
    // On the picture, away from the link's own text.
    await page
      .locator(`#${firstReadyTool.slug}`)
      .click({ position: { x: 120, y: 60 } });
    await page.waitForLoadState("networkidle");

    await expect(page).toHaveURL(new RegExp(`/tools/${firstReadyTool.slug}`));
    await expect(page.getByTestId("tool-heading")).toContainText(
      firstReadyTool.name
    );
  });

  test("lists every tool once, grouped, numbered in catalog order", async ({
    page,
  }) => {
    const entries = getCatalogEntries();
    expect(entries.map((e) => e.tool.slug).sort()).toEqual(
      tools.map((t) => t.slug).sort()
    );

    const names = page.locator("#tools h3");
    await expect(names).toHaveCount(tools.length);
    // BuddyName's line-break hint is a <wbr>, not a character, so the
    // text is the plain name.
    const rendered = (await names.allTextContents()).map((text) =>
      text.trim()
    );
    expect(rendered).toEqual(entries.map((e) => e.tool.name));

    const numbers = await page
      .locator("#tools article")
      .evaluateAll((cards) =>
        cards.map((card) => card.textContent?.match(/(?:^|No\. |\D)(\d\d)(?: ·|\D)/)?.[1])
      );
    expect(numbers).toEqual(entries.map((e) => e.no));
  });
});
