import Link from "next/link";
import Image from "next/image";

// The "buddy" is orange: the same two-tone split the tool names use
// (PixelBuddy, PeekBuddy, ...), each in its own colour.
export default function Wordmark() {
  return (
    <Link
      href="/"
      className="flex min-h-11 shrink-0 items-center gap-2 font-display text-[1.375rem] font-bold tracking-[-0.02em] text-foreground"
    >
      <Image
        src="/logo-header-light.svg"
        // Decorative: the link's visible text ("nobuddy") is already its
        // accessible name. alt="" excludes the image from the accessibility
        // tree; no title either, since that also contributes to the
        // computed accessible name.
        alt=""
        width={24}
        height={24}
        className="shrink-0 dark:hidden"
      />
      <Image
        src="/logo-header-dark.svg"
        alt=""
        width={24}
        height={24}
        className="hidden shrink-0 dark:block"
      />
      <span>
        no<span className="text-accent">buddy</span>
      </span>
    </Link>
  );
}
