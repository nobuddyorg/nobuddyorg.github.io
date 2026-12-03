import { test, expect } from "@playwright/test";
import { tools } from "../src/app/tools/tools";

const comingSoon = tools.filter((t) => t.status === "coming_soon");

test("every coming-soon card links out to its GitHub repo", async ({
  page,
}) => {
  test.skip(comingSoon.length === 0, "no coming-soon tools");

  await page.goto("/tools");

  const comingSoonCards = page.getByTestId("coming_soon");
  await expect(comingSoonCards).toHaveCount(comingSoon.length);

  for (const [i, tool] of comingSoon.entries()) {
    const link = comingSoonCards.nth(i).locator("xpath=ancestor::a");
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute("href", tool.github);
  }
});
