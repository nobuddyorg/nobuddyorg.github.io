import { MetadataRoute } from "next";
import { tools, hasOwnPage } from "./tools/tools";
import { SITE_URL } from "./constants";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // No lastModified: the export has no per-page edit date, and stamping
  // every URL with the build time on each deploy teaches crawlers to
  // ignore the field altogether.
  const toolPages = tools
    .filter(hasOwnPage)
    .map((tool) => ({
      url: `${SITE_URL}/tools/${tool.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [
    {
      url: SITE_URL,
      changeFrequency: "yearly" as const,
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    ...toolPages,
  ];
}
