import { test, expect } from "@playwright/test";
import { contrastRatio } from "./utils/contrast";

const cases = [
  { path: "/", label: "homepage hero subtitle", testId: "hero-subtitle" },
  { path: "/tools", label: "tools hub subtitle", testId: "tools-subtitle" },
];

test.describe("subtitle text contrast", () => {
  for (const { path, label, testId } of cases) {
    for (const colorScheme of ["light", "dark"] as const) {
      test(`${label} meets WCAG AA (4.5:1) in ${colorScheme} mode`, async ({
        page,
      }) => {
        await page.emulateMedia({ colorScheme });
        await page.goto(path);

        const { color, bg, mutedToken } = await page
          .getByTestId(testId)
          .evaluate((node) => {
            // The subtitle must take the muted token, not silently fall
            // back to the inherited foreground (which would also pass AA,
            // masking a typo'd or missing class name).
            const probe = document.createElement("span");
            probe.style.color = "var(--muted)";
            document.body.appendChild(probe);
            const mutedToken = getComputedStyle(probe).color;
            probe.remove();

            return {
              color: getComputedStyle(node).color,
              bg: getComputedStyle(document.body).backgroundColor,
              mutedToken,
            };
          });

        expect(color).toBe(mutedToken);
        expect(await contrastRatio(page, bg, color)).toBeGreaterThanOrEqual(
          4.5
        );
      });
    }
  }
});
