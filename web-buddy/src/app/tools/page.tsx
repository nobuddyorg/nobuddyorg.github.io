import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "../constants";

// The catalog used to live here; it is the home page now. This address is
// kept only so old links and bookmarks still land on the catalog.
//
// The site is a static export on GitHub Pages, so there is no server to
// answer with a redirect. A meta refresh in the page itself is the one
// thing that works without JavaScript; Next has no metadata field for
// http-equiv, so the tag is rendered below and React hoists it to <head>.
const CATALOG_PATH = "/#tools";

export const metadata: Metadata = {
  title: "The Buddy Compendium | nobuddy.org",
  description: "The Buddy Compendium has moved to the nobuddy.org home page.",
  metadataBase: new URL(SITE_URL),
  // Tell search engines the home page is the real one.
  alternates: { canonical: `${SITE_URL}/` },
  robots: { index: false, follow: true },
};

export default function ToolsMovedPage() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${CATALOG_PATH}`} />
      <main className="mx-auto flex max-w-[72.75rem] flex-col items-start px-4 py-16 sm:px-8 sm:py-24">
        <p className="mb-4 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-accent">
          Moved
        </p>
        <h1
          data-testid="tools-moved-heading"
          className="mb-4 font-display text-[clamp(1.875rem,8vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.025em]"
        >
          The Buddy Compendium is on the home page now
        </h1>
        <p className="mb-8 max-w-xl text-lg leading-normal text-muted">
          You should be taken there automatically. If nothing happens, use
          the button.
        </p>
        <Link href={CATALOG_PATH} className="btn-primary btn-lg">
          Go to the catalog
        </Link>
      </main>
    </>
  );
}
