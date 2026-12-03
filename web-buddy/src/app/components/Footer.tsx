import Link from "next/link";
import { GITHUB_URL } from "../constants";
import Wordmark from "./Wordmark";

const navLink =
  "inline-flex min-h-11 items-center font-semibold text-foreground transition-colors hover:text-accent";

export default function Footer() {
  return (
    <footer className="border-t-2 border-line bg-background text-muted">
      <div className="mx-auto flex max-w-[81.5rem] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-8 sm:px-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <Wordmark />
          <p className="text-[0.9375rem] leading-normal">
            A private, non-commercial project.
          </p>
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-7 text-[0.9375rem]"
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
