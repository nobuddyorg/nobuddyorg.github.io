import { test, expect } from "@playwright/test";
import { tools } from "../src/app/tools/tools";

const readyTools = tools.filter((t) => t.status === "ready");
const comingSoonTools = tools.filter((t) => t.status === "coming_soon");
const discontinuedTools = tools.filter((t) => t.status === "discontinued");
const firstReadyTool = readyTools[0];

test.describe("NoBuddy main page - cards section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tools");
    await expect(
      page.getByTestId("tools-heading")
    ).toBeVisible();
    await expect(page.locator("#tools a")).toHaveCount(tools.length);
  });

  test(`has exactly ${readyTools.length} enabled card(s) in #tools`, async ({
    page,
  }) => {
    const enabledCards = page.getByTestId("ready");
    await expect(enabledCards).toHaveCount(readyTools.length);
    await expect(enabledCards.first()).toBeVisible();
  });

  test("first enabled card has correct href", async ({ page }) => {
    const firstEnabledCardLink = page.getByRole("link", {
      name: new RegExp(firstReadyTool.name),
    });
    await expect(firstEnabledCardLink).toBeVisible();
    await expect(firstEnabledCardLink).toHaveAttribute(
      "href",
      `/tools/${firstReadyTool.slug}`
    );
  });

  test("coming-soon cards link out to their GitHub repo, not an internal route", async ({
    page,
  }) => {
    const disabledCards = page.getByTestId("coming_soon");
    await expect(disabledCards).toHaveCount(comingSoonTools.length);

    test.skip(
      comingSoonTools.length === 0,
      "no coming-soon tools"
    );

    const firstComingSoon = comingSoonTools[0];
    const cardLink = disabledCards.first().locator("xpath=ancestor::a");
    await expect(cardLink).toHaveCount(1);
    await expect(cardLink).toHaveAttribute("href", firstComingSoon.github);
    await expect(cardLink).toHaveAttribute("target", "_blank");
  });

  test("discontinued cards link to their own tool page, not GitHub", async ({
    page,
  }) => {
    const discontinuedCards = page.getByTestId("discontinued");
    await expect(discontinuedCards).toHaveCount(discontinuedTools.length);

    test.skip(
      discontinuedTools.length === 0,
      "no discontinued tools"
    );

    const firstDiscontinued = discontinuedTools[0];
    const cardLink = discontinuedCards.first().locator("xpath=ancestor::a");
    await expect(cardLink).toHaveAttribute(
      "href",
      `/tools/${firstDiscontinued.slug}`
    );
  });

  test("clicking the first enabled card navigates and shows content", async ({
    page,
  }) => {
    const firstEnabledCardLink = page.getByRole("link", {
      name: new RegExp(firstReadyTool.name),
    });
    await expect(firstEnabledCardLink).toBeVisible();

    await firstEnabledCardLink.click();
    await page.waitForLoadState("networkidle");

    await expect(page).toHaveURL(new RegExp(`/tools/${firstReadyTool.slug}`));
    await expect(page.getByTestId("tool-heading")).toContainText(
      firstReadyTool.name
    );
  });

  test("lists every tool on one page, in tools.ts order", async ({ page }) => {
    const names = page.locator("#tools h3");
    await expect(names).toHaveCount(tools.length);
    const rendered = (await names.allTextContents()).map((text) =>
      // Drop the "$" prompt, and the zero-width space BuddyName puts
      // before "Buddy" as a line-break hint.
      text.replace(/[$\u200b]/g, "").trim().toLowerCase()
    );
    expect(rendered).toEqual(tools.map((t) => t.name.toLowerCase()));
    await expect(
      page.getByRole("navigation", { name: "Tools pagination" })
    ).toHaveCount(0);
  });
});
