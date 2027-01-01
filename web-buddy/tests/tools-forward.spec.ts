import { test, expect } from "@playwright/test";
import { SITE_URL } from "../src/app/constants";

// /tools was the catalog's own page. The catalog is the home page now, and
// the old address only forwards there. GitHub Pages can't redirect on the
// server, so the forward has to be in the HTML itself.
test.describe("/tools forwards to the catalog on the home page", () => {
  test("the raw HTML carries a meta refresh, without needing JavaScript", async ({
    request,
    baseURL,
  }) => {
    const response = await request.get(`${baseURL}/tools`);
    expect(response.status()).toBe(200);
    const html = await response.text();

    const head = html.slice(0, html.indexOf("</head>"));
    expect(head).toMatch(
      /<meta http-equiv="refresh" content="0; url=\/#tools"\s*\/?>/i
    );
  });

  test("search engines are pointed at the home page and told not to index this one", async ({
    request,
    baseURL,
  }) => {
    const html = await (await request.get(`${baseURL}/tools`)).text();

    // Same canonical as the home page itself declares.
    const home = await (await request.get(`${baseURL}/`)).text();
    const canonical = /<link rel="canonical" href="([^"]+)"/;
    expect(html.match(canonical)?.[1]).toBe(home.match(canonical)?.[1]);
    expect(html.match(canonical)?.[1]).toMatch(
      new RegExp(`^${SITE_URL}/?$`)
    );
    expect(html).toMatch(/<meta name="robots" content="noindex, follow"/);
  });

  test("a visitor following an old link ends up at the catalog", async ({
    page,
  }) => {
    await page.goto("/tools");

    await expect(page).toHaveURL(/\/#tools$/);
    await expect(page.locator("#tools article").first()).toBeInViewport();
  });

  test("with the forward blocked, the page still offers a link to the catalog", async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    // Hold the page still: a 204 leaves the browser where it is. An aborted
    // request can replace the page with the browser's own error page.
    await page.route("**/*", (route) =>
      new URL(route.request().url()).pathname === "/"
        ? route.fulfill({ status: 204 })
        : route.continue()
    );
    await page.goto("/tools", { waitUntil: "commit" });

    await expect(
      page.getByRole("link", { name: "Go to the catalog" })
    ).toHaveAttribute("href", "/#tools");
    await context.close();
  });

  test("\"Tools\" in the header jumps to the catalog from another page", async ({
    page,
  }) => {
    await page.goto("/about");
    await page
      .getByRole("banner")
      .getByRole("link", { name: "Tools" })
      .click();

    await expect(page).toHaveURL(/\/#tools$/);
    await expect(page.locator("#tools article").first()).toBeInViewport();
  });

  test("nothing on the site links to /tools any more", async ({ page }) => {
    for (const path of ["/", "/about", "/this-page-does-not-exist"]) {
      await page.goto(path);
      await expect(page.locator('a[href="/tools"]')).toHaveCount(0);
      await expect(
        page.getByRole("banner").getByRole("link", { name: "Tools" })
      ).toHaveAttribute("href", "/#tools");
    }
  });
});
