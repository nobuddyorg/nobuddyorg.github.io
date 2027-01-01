import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { tools, hasOwnPage } from "../src/app/tools/tools";

// Automated accessibility checks on every page, in both themes, at phone and
// desktop width: axe's WCAG 2.x A/AA rules and its best practices.
// /tools is left out, it forwards to the home page at once.
const paths = [
  "/",
  "/about",
  "/this-page-does-not-exist",
  ...tools.filter(hasOwnPage).map((tool) => `/tools/${tool.slug}`),
];

const screens = {
  phone: { width: 390, height: 844 },
  desktop: { width: 1280, height: 900 },
};

// The rules look at the DOM and at computed styles, so a second browser
// would only repeat the findings.
test.skip(({ browserName }) => browserName !== "chromium");

for (const [screen, viewport] of Object.entries(screens)) {
  for (const colorScheme of ["light", "dark"] as const) {
    test.describe(`${screen}, ${colorScheme}`, () => {
      test.use({ viewport, colorScheme });

      for (const path of paths) {
        test(`${path} has no axe violations`, async ({ page }, testInfo) => {
          await page.goto(path);
          // axe skips hidden content, so unfold everything first.
          await page.evaluate(() =>
            document
              .querySelectorAll("details")
              .forEach((details) => (details.open = true))
          );

          const results = await new AxeBuilder({ page }).analyze();
          await testInfo.attach("axe-results", {
            body: JSON.stringify(results, null, 2),
            contentType: "application/json",
          });

          expect(
            results.violations.map(({ id, help, nodes }) => ({
              id,
              help,
              nodes: nodes.map(({ target, failureSummary }) => ({
                target,
                failureSummary,
              })),
            }))
          ).toEqual([]);
        });
      }
    });
  }
}
