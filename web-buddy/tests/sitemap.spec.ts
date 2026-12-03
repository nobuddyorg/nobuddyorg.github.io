import { test, expect } from "@playwright/test";
import { tools, hasOwnPage } from "../src/app/tools/tools";
import { SITE_URL } from "../src/app/constants";

test.describe("sitemap.xml", () => {
  test("lists every real route: home, /about, and ready tool pages", async ({
    request,
  }) => {
    const response = await request.get("/sitemap.xml");
    const body = await response.text();

    const expectedRoutes = [
      SITE_URL,
      `${SITE_URL}/about`,
      ...tools
        .filter(hasOwnPage)
        .map((tool) => `${SITE_URL}/tools/${tool.slug}`),
    ];

    for (const route of expectedRoutes) {
      expect(body).toContain(`<loc>${route}</loc>`);
    }
  });

  test("leaves out /tools, which only forwards to the home page", async ({
    request,
  }) => {
    const response = await request.get("/sitemap.xml");
    const body = await response.text();

    expect(body).not.toContain(`<loc>${SITE_URL}/tools</loc>`);
  });
});
