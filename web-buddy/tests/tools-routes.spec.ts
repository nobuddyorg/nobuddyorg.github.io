import { test, expect } from "@playwright/test";
import { tools, hasOwnPage } from "../src/app/tools/tools";

const readyTools = tools.filter(hasOwnPage);

// Each tool page always renders the "Built with" card inside the "What it
// does" section, plus the fact strip and the way back to the catalog.

for (const tool of readyTools) {
  test.describe(`/tools/${tool.slug}`, () => {
    test(`renders ${tool.name} heading and key sections`, async ({
      page,
    }) => {
      await page.goto(`/tools/${tool.slug}`);

      await expect(page.getByTestId("tool-heading")).toContainText(
        tool.name
      );
      await expect(
        page.getByRole("heading", { name: "What it does" })
      ).toBeVisible();
      await expect(
        page.getByRole("heading", { name: "Built with" })
      ).toBeVisible();
      await expect(page.getByText("Works on", { exact: true })).toBeVisible();
      await expect(
        page.getByRole("link", { name: "← The Buddy Compendium" })
      ).toHaveAttribute("href", `/#${tool.slug}`);
    });
  });
}
