import { test, expect } from "@playwright/test";
import { createMetadata } from "../src/app/metadata";
import { tools, hasOwnPage } from "../src/app/tools/tools";

// An empty previewImage must fall back to the site logo, never to the bare
// homepage URL. No tool page leaves it empty today, so the fallback is
// checked on createMetadata directly.
test("an empty preview image falls back to the default logo, not the homepage", () => {
  const metadata = createMetadata({
    title: "Example",
    description: "Example",
    slug: "/tools/example",
    image: "",
  });

  const images = metadata.openGraph?.images as { url: string }[];
  expect(images[0].url).not.toBe("https://nobuddy.org/");
  expect(images[0].url).toBe("https://nobuddy.org/nobuddy_logo_preview.webp");
});

for (const tool of tools.filter(hasOwnPage)) {
  test(`${tool.slug} og:image is its own preview image`, async ({
    request,
    baseURL,
  }) => {
    const response = await request.get(`${baseURL}/tools/${tool.slug}`);
    const html = await response.text();

    const match = html.match(/<meta property="og:image" content="([^"]+)"/);
    expect(match).not.toBeNull();
    expect(tool.previewImage).toBeTruthy();
    expect(match![1]).toBe(`https://nobuddy.org${tool.previewImage}`);
  });
}
