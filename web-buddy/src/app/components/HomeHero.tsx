import { getCatalogEntries } from "../tools/tools";
import Image from "next/image";

export default function HomeHero() {
  const entries = getCatalogEntries();

  return (
    <section aria-labelledby="hero-heading">
      <div className="mx-auto flex max-w-[81.5rem] flex-col gap-x-14 gap-y-10 px-4 pb-12 pt-10 sm:px-8 sm:pb-[4.5rem] sm:pt-16 lg:flex-row lg:items-center">
        <div className="flex min-w-0 flex-1 flex-col items-start">
          <p className="mb-5 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-accent">
            The Buddy Compendium · {entries.length} entries
          </p>

          {/* Each phrase is its own inline-block, so the headline breaks
              between phrases first and only wraps inside one when the
              screen is narrower than the phrase itself. */}
          <h1
            id="hero-heading"
            data-testid="hero-heading"
            className="mb-5 font-display text-[clamp(1.75rem,8.4vw,2.75rem)] font-extrabold leading-[1.05] tracking-[-0.025em] lg:text-[clamp(2.5rem,4.05vw,3.625rem)]"
          >
            <span className="inline-block">Open source,</span>{" "}
            <span className="inline-block">mildly overengineered,</span>{" "}
            <span className="inline-block">
              built for{" "}
              <span className="rounded-md bg-amber px-[0.12em] text-on-amber">
                fun.
              </span>
            </span>
          </h1>

          <p
            data-testid="hero-subtitle"
            className="mb-7 max-w-[38.75rem] text-[1.0625rem] leading-normal text-muted text-pretty sm:text-[1.1875rem]"
          >
            {entries.length === 12 ? "A dozen" : entries.length} small tools
            for oddly specific problems: finding geocache
            power trails, stacking long exposures, load-testing your app,
            wallpapering your board game shelf.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#tools" className="btn-primary btn-lg">
              Pick a Buddy
            </a>
            <span className="font-mono text-[0.8125rem] text-muted">
              $ nobuddy tools --list
            </span>
          </div>
        </div>

        {/* Every icon jumps to its card. Six across on a phone keeps the
            hero short; four across from the desktop breakpoint up. */}
        <nav
          aria-label="All Buddies"
          className="grid w-full shrink-0 grid-cols-6 gap-2.5 pb-1 pr-1 sm:gap-3.5 lg:w-[25.625rem] lg:grid-cols-4"
        >
          {entries.map(({ tool }) => (
            <a
              key={tool.slug}
              href={`#${tool.slug}`}
              aria-label={tool.name}
              title={tool.name}
              className="tray-tile flex aspect-square items-center justify-center rounded-xl border-2 border-line bg-plate shadow-[3px_3px_0_var(--shadow)] sm:rounded-2xl sm:shadow-[4px_4px_0_var(--shadow)]"
            >
              <Image
                src={tool.logo}
                alt=""
                width={64}
                height={64}
                className="h-[66%] w-[66%] object-contain"
              />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
