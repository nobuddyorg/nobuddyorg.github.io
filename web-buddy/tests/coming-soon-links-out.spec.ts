import { test, expect } from "@playwright/test";
import { tools } from "../src/app/tools/tools";

const comingSoon = tools.filter((t) => t.status === "coming_soon");

test("every coming-soon card links out to its GitHub repo", async ({
  page,
}) => {
  test.skip(comingSoon.length === 0, "no coming-soon tools");

  await page.goto("/tools");

  await expect(page.getByTestId("coming_soon")).toHaveCount(comingSoon.length);

  for (const tool of comingSoon) {
    const link = page
      .locator(`#${tool.slug}`)
      .getByRole("link", { name: `Follow ${tool.name} on GitHub` });
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute("href", tool.github);
  }
});
