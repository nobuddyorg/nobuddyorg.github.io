import HomeHero from "./components/HomeHero";
import Catalog from "./components/Catalog";
import HouseRules from "./components/HouseRules";
import JsonLd, { type JsonLdData } from "./components/JsonLd";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "./constants";
import { createMetadata } from "./metadata";

const title = SITE_NAME;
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
  name: SITE_NAME,
  description,
  url,
};

export default function HomePage() {
  return (
    <>
      <JsonLd id="jsonld-home" data={jsonLd} />
      <main>
        <HomeHero />
        <Catalog />
        <HouseRules />
      </main>
    </>
  );
}
