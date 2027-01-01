import { test, expect } from "@playwright/test";
import { contrastRatio } from "./utils/contrast";
import { tools } from "../src/app/tools/tools";

test("every app has a colour of its own", () => {
  expect(new Set(tools.map((tool) => tool.color.base)).size).toBe(tools.length);
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`app colours are readable as text and behind button text in ${colorScheme} mode`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("/");

    for (const tool of tools) {
      const { ink, onApp, page: paper, surface } = await page
        .locator(`#${tool.slug}`)
        .evaluate((card) => {
          const read = (name: string) =>
            getComputedStyle(card).getPropertyValue(name).trim();
          return {
            ink: getComputedStyle(card.querySelector("h3 span")!).color,
            onApp: read("--on-app"),
            page: read("--background"),
            surface: read("--surface"),
          };
        });
      for (const background of [paper, surface]) {
        expect(
          await contrastRatio(page, ink, background),
          `${tool.name} on ${background}`
        ).toBeGreaterThanOrEqual(4.5);
      }
      expect(
        await contrastRatio(page, tool.color.base, onApp),
        `${tool.name} button`
      ).toBeGreaterThanOrEqual(4.5);
    }
  });
}
