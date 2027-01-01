import Link from "next/link";
import { GITHUB_URL } from "../constants";

// Quieter than the header's links, but still 44px tall for touch.
const navLink =
  "inline-flex min-h-11 items-center transition-colors hover:text-accent";

export default function Footer() {
  return (
    <footer className="border-t-2 border-rule bg-background text-muted">
      <div className="mx-auto flex max-w-[72.75rem] flex-wrap items-center justify-between gap-x-8 px-4 py-4 sm:px-8">
        <p className="text-sm leading-normal">
          A private, non-commercial project.
        </p>
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-5 text-sm"
        >
          <Link href="/#tools" className={navLink}>
            Tools
          </Link>
          <Link href="/about" className={navLink}>
            About &amp; Impressum
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className={navLink}
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
