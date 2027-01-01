import { test, expect } from "@playwright/test";
import { tools, hasOwnPage } from "../src/app/tools/tools";

const paths = [
  "/",
  ...tools.filter(hasOwnPage).map((tool) => `/tools/${tool.slug}`),
];

for (const path of paths) {
  test(`${path}: screenshots are lazy, sized, and every srcset file exists`, async ({
    page,
    request,
  }) => {
    await page.goto(path);

    const pictures = await page.locator("main img[srcset]").evaluateAll((all) =>
      (all as HTMLImageElement[]).map((img) => ({
        loading: img.loading,
        ratio:
          Number(img.getAttribute("width")) /
          Number(img.getAttribute("height")),
        files: img.srcset.split(", ").map((part) => part.split(" ")[0]),
      }))
    );

    // Only the first picture may load before it is scrolled to.
    expect(
      pictures.slice(1).filter(({ loading }) => loading !== "lazy")
    ).toEqual([]);
    for (const { ratio, files } of pictures) {
      expect(ratio).toBeGreaterThan(0);
      for (const file of files) {
        const response = await request.head(file);
        expect(response.status(), file).toBe(200);
      }
    }
  });
}
