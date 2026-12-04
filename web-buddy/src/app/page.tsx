import HomeHero from "./components/HomeHero";
import Catalog from "./components/Catalog";
import HouseRules from "./components/HouseRules";
import JsonLd, { type JsonLdData } from "./components/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  TOOLS_DESCRIPTION,
  HOME_TITLE,
  AUTHOR_NAME,
} from "./constants";
import { tools, hasOwnPage } from "./tools/tools";
import { createMetadata } from "./metadata";

const title = HOME_TITLE;
const slug = "/";
const url = `${SITE_URL}${slug}`;

const description = SITE_DESCRIPTION;

export const metadata = createMetadata({
  title,
  description,
  slug,
});

const jsonLd: JsonLdData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  // Google takes the site name it shows above results from here; the
  // brand every title ends with, not the tagline, so people recognise it.
  name: "nobuddy.org",
  alternateName: [AUTHOR_NAME, SITE_NAME],
  description,
  url,
};

// The catalog itself, as a list search engines can read. It used to be
// /tools' own entity; the catalog is part of this page now.
const catalogJsonLd: JsonLdData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "The Buddy Compendium",
  description: TOOLS_DESCRIPTION,
  url,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: tools.filter(hasOwnPage).map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/tools/${tool.slug}`,
      name: tool.name,
    })),
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd id="jsonld-home" data={jsonLd} />
      <JsonLd id="jsonld-catalog" data={catalogJsonLd} />
      <main>
        <HomeHero />
        <Catalog />
        <HouseRules />
      </main>
    </>
  );
}
