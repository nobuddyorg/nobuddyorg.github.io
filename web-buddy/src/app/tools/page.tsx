import { SITE_URL, TOOLS_DESCRIPTION } from "../constants";
import Catalog from "../components/Catalog";
import { createMetadata } from "../metadata";
import JsonLd, { type JsonLdData } from "../components/JsonLd";
import { tools, hasOwnPage } from "./tools";

const title = "The Buddy Compendium";
const slug = "/tools";
const url = `${SITE_URL}${slug}`;

const description = TOOLS_DESCRIPTION;

export const metadata = createMetadata({
  title,
  description,
  slug,
});

const pagedTools = tools.filter(hasOwnPage);

const jsonLd: JsonLdData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: title,
  description,
  url,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: pagedTools.map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/tools/${tool.slug}`,
      name: tool.name,
    })),
  },
};

export default function ToolsPage() {
  return (
    <>
      <JsonLd id="jsonld-tools" data={jsonLd} />
      <main>
        <div className="mx-auto max-w-[81.5rem] px-4 pb-10 pt-10 sm:px-8 sm:pb-12 sm:pt-14">
          <p className="mb-4 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-accent">
            {tools.length} entries
          </p>
          <h1
            data-testid="tools-heading"
            className="mb-4 font-display text-[clamp(1.875rem,8vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.025em]"
          >
            The Buddy Compendium
          </h1>
          <p
            data-testid="tools-subtitle"
            className="max-w-[38.75rem] text-[1.0625rem] leading-normal text-muted text-pretty sm:text-[1.1875rem]"
          >
            Every Buddy, sorted by where it runs: in your browser, on your
            device, or on your own infrastructure.
          </p>
        </div>
        <Catalog />
      </main>
    </>
  );
}
