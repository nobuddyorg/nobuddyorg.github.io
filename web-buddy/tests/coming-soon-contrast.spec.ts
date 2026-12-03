import { test, expect } from "@playwright/test";
import { contrastRatio } from "./utils/contrast";
import { tools } from "../src/app/tools/tools";

const firstComingSoonIndex = tools.findIndex((t) => t.status === "coming_soon");

// Coming-soon cards are drawn quieter than ready ones (dashed outline, no
// fill, dimmed icon). Their text still has to be readable. The card has no
// fill of its own, so the description is measured against the page
// background; any opacity on the way up is blended in the same way the
// browser paints it.
test.describe("coming-soon card text contrast", () => {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`description meets WCAG AA (4.5:1) in ${colorScheme} mode`, async ({
      page,
    }) => {
      test.skip(firstComingSoonIndex === -1, "no coming-soon tools");

      await page.emulateMedia({ colorScheme });
      await page.goto("/tools");

      const card = page.getByTestId("coming_soon").first();
      await card.scrollIntoViewIfNeeded();

      const { effectiveBg, effectiveText } = await card.evaluate((cardEl) => {
        const node = cardEl.querySelector("p")!;
        let opacity = 1;
        for (
          let el: Element | null = node;
          el && el !== document.body;
          el = el.parentElement
        ) {
          opacity *= parseFloat(getComputedStyle(el).opacity || "1");
        }

        // Tailwind v4 computed colors can come back as lab()/oklch(), not
        // just rgb() — normalize via canvas, which every browser resolves
        // to concrete sRGB bytes regardless of the input color space.
        const toRgbBytes = (color: string) => {
          const canvas = document.createElement("canvas");
          canvas.width = 1;
          canvas.height = 1;
          const ctx = canvas.getContext("2d")!;
          ctx.fillStyle = color;
          ctx.fillRect(0, 0, 1, 1);
          const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
          return [r, g, b];
        };

        const [pr, pg, pb] = toRgbBytes(
          getComputedStyle(document.body).backgroundColor
        );
        const [tr, tg, tb] = toRgbBytes(getComputedStyle(node).color);
        const blend = (page: number, own: number) =>
          Math.round(page * (1 - opacity) + own * opacity);

        return {
          effectiveBg: `rgb(${pr}, ${pg}, ${pb})`,
          effectiveText: `rgb(${blend(pr, tr)}, ${blend(pg, tg)}, ${blend(pb, tb)})`,
        };
      });

      expect(
        await contrastRatio(page, effectiveBg, effectiveText)
      ).toBeGreaterThanOrEqual(4.5);
    });
  }
});
