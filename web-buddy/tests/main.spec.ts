import { test, expect } from "@playwright/test";
import {
  tools,
  getCatalogEntries,
  primaryAction,
} from "../src/app/tools/tools";

const readyTools = tools.filter((t) => t.status === "ready");
const comingSoonTools = tools.filter((t) => t.status === "coming_soon");
const discontinuedTools = tools.filter((t) => t.status === "discontinued");
const firstReadyTool = getCatalogEntries()[0].tool;

test.describe("NoBuddy catalog - cards section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tools");
    await expect(page.getByTestId("tools-heading")).toBeVisible();
    await expect(page.locator("#tools article")).toHaveCount(tools.length);
  });

  test(`has exactly ${readyTools.length} ready card(s) in #tools`, async ({
    page,
  }) => {
    const readyCards = page.getByTestId("ready");
    await expect(readyCards).toHaveCount(readyTools.length);
    await expect(readyCards.first()).toBeVisible();
  });

  test("every ready card carries its primary action and a details link", async ({
    page,
  }) => {
    for (const tool of readyTools) {
      const card = page.locator(`#${tool.slug}`);
      const action = primaryAction(tool);

      const actionLink = card.getByRole("link", {
        name: `${action.label}: ${tool.name}`,
      });
      await expect(actionLink).toHaveAttribute("href", action.href);
      await expect(actionLink).toHaveAttribute("target", "_blank");

      await expect(
        card.getByRole("link", { name: `${tool.name} details` })
      ).toHaveAttribute("href", `/tools/${tool.slug}`);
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

  test("the first card's details link navigates and shows content", async ({
    page,
  }) => {
    const details = page.getByRole("link", {
      name: `${firstReadyTool.name} details`,
    });
    await expect(details).toBeVisible();

    await details.click();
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
    const rendered = (await names.allTextContents()).map((text) =>
      // Drop the zero-width space BuddyName puts before "Buddy" as a
      // line-break hint.
      text.replace(/​/g, "").trim()
    );
    expect(rendered).toEqual(entries.map((e) => e.tool.name));

    const numbers = await page
      .locator("#tools article")
      .evaluateAll((cards) =>
        cards.map((card) => card.textContent?.match(/No\. (\d\d)/)?.[1])
      );
    expect(numbers).toEqual(entries.map((e) => e.no));
  });
});
