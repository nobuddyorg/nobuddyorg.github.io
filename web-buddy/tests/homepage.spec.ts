import { test, expect } from "@playwright/test";
import { tools, getCatalog, getCatalogEntries } from "../src/app/tools/tools";

test.describe("homepage: hero, catalog and house rules", () => {
  test("states what the site is and lists every Buddy right away", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.getByTestId("hero-heading")).toContainText(
      "carefully built"
    );
    await expect(page.getByTestId("hero-subtitle")).toBeVisible();

    const hrefs = await page
      .getByRole("navigation", { name: "All Buddies" })
      .getByRole("link")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    expect(hrefs).toEqual(
      getCatalogEntries().map(({ tool }) => `#${tool.slug}`)
    );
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

  test("every logo in the hero jumps to that Buddy's card", async ({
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

  test("shows the value proposition and the first logos on a phone", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");

    await expect(page.getByTestId("hero-subtitle")).toBeInViewport();
    await expect(
      page
        .getByRole("navigation", { name: "All Buddies" })
        .getByRole("link")
        .first()
    ).toBeInViewport();
  });

  test("two large cards share a row on a desktop, cut to one height; the small cards share one row", async ({
    page,
  }) => {
    await page.goto("/");

    for (const group of getCatalog()) {
      const boxes = await page
        .locator(`#${group.id} article`)
        .evaluateAll((cards) =>
          cards.map((card) => ({
            top: Math.round(card.getBoundingClientRect().top),
            picture: Math.round(
              card.querySelector(".app-shot")?.getBoundingClientRect().height ??
                0
            ),
          }))
        );
      const perRow = group.id === "offshelf" ? 3 : 2;
      boxes.forEach((box, i) =>
        expect(box.top).toBe(boxes[i - (i % perRow)].top)
      );
      expect(new Set(boxes.map((box) => box.picture)).size).toBe(1);
    }
  });

  test("says that most browser apps can also be installed on a phone", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByText("Most can also be installed on your phone as an app")
    ).toBeVisible();

    await page.goto("/tools/dicebuddy");
    await expect(
      page.getByText("Optional, on your phone")
    ).toBeVisible();

    // No web app manifest, so a phone can't install it.
    await page.goto("/tools/gamegallerybuddy");
    await expect(
      page.getByText("Optional, on your phone")
    ).toHaveCount(0);
  });

  test("names are underlined up to \"Buddy\", like in the apps, and fully on hover", async ({
    page,
  }) => {
    const visibleLine = (el: Element) => {
      const { borderBottomWidth, borderBottomColor } = getComputedStyle(el);
      return (
        parseFloat(borderBottomWidth) >= 2 &&
        borderBottomColor !== "rgba(0, 0, 0, 0)"
      );
    };

    await page.goto("/");
    const names = page.locator("#tools h3");
    await expect(names).toHaveCount(tools.length);
    for (const name of await names.all()) {
      const [stem, buddy] = await name.locator("span").all();
      expect(await stem.evaluate(visibleLine)).toBe(true);
      expect(await buddy.evaluate(visibleLine)).toBe(false);
    }

    const card = page.locator("#dicebuddy");
    await card.hover();
    expect(
      await card.locator("h3 span").last().evaluate(visibleLine)
    ).toBe(true);

    await page.goto("/tools/dicebuddy");
    const [stem, buddy] = await page.locator("h1 span").all();
    expect(await stem.evaluate(visibleLine)).toBe(true);
    expect(await buddy.evaluate(visibleLine)).toBe(false);
  });

  test("renders the house rules", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: "House rules" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Still a hobby, taken seriously." })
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
