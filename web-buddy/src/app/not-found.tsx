import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found - nobuddy.org",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-[72.75rem] flex-col items-start px-4 py-16 sm:px-8 sm:py-24">
      <p className="mb-5 font-mono text-[0.8125rem] text-muted [overflow-wrap:anywhere]">
        <span className="text-accent">$</span> nobuddy open this-page
        <br />
        nobuddy: no such Buddy
      </p>
      <h1 className="mb-4 font-display text-[clamp(4rem,22vw,9rem)] font-extrabold leading-none tracking-[-0.04em]">
        404
      </h1>
      <p className="mb-8 max-w-xl text-lg leading-normal text-muted sm:text-xl">
        This page doesn&apos;t exist, or has wandered off somewhere.
      </p>
      <div className="flex flex-wrap gap-4">
        <Link href="/" className="btn-primary btn-lg">
          Back to Home
        </Link>
        <Link href="/#tools" className="btn-secondary btn-lg">
          Browse the Tools
        </Link>
      </div>
    </main>
  );
}
