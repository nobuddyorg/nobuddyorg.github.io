import Link from "next/link";
import { GITHUB_URL } from "../constants";
import Wordmark from "./Wordmark";

const navLink =
  "inline-flex min-h-11 items-center font-semibold text-foreground transition-colors hover:text-accent";

// Not fixed on purpose: three links don't earn a permanent strip of the
// screen, and the footer repeats them at the other end of every page.
export default function Header() {
  return (
    <header className="border-b-2 border-line-strong bg-background">
      <nav className="mx-auto flex max-w-[81.5rem] flex-wrap items-center justify-between gap-x-4 px-4 py-1 sm:px-8">
        <Wordmark />
        <div className="flex items-center gap-x-4 text-[0.9375rem] sm:gap-x-7 sm:text-base">
          <Link href="/#tools" className={navLink}>
            Tools
          </Link>
          <Link href="/about" className={navLink}>
            About
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className={navLink}
          >
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}
