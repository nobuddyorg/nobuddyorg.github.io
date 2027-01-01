import { appColor, getCatalogEntries } from "../tools/tools";
import LogoTile from "./LogoTile";

export default function HomeHero() {
  const entries = getCatalogEntries();

  return (
    <section aria-labelledby="hero-heading">
      <div className="mx-auto flex max-w-[72.75rem] flex-col items-start px-4 pb-8 pt-10 sm:px-8 sm:pt-16">
        <p className="mb-5 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-accent">
          The Buddy Compendium · {entries.length} entries
        </p>

        {/* Each phrase is its own inline-block, so the headline breaks
            between phrases first and only wraps inside one when the
            screen is narrower than the phrase itself. The line height
            keeps the amber box clear of the comma above it. */}
        <h1
          id="hero-heading"
          data-testid="hero-heading"
          className="mb-4 max-w-[50rem] font-display text-[clamp(1.75rem,9.2vw,3.5rem)] font-extrabold leading-[1.14] tracking-[-0.025em]"
        >
          <span className="inline-block">Open source,</span>{" "}
          <span className="inline-block">carefully built,</span>{" "}
          <span className="inline-block">
            made to be{" "}
            <span className="rounded-md bg-amber px-[0.12em] text-on-amber">
              useful.
            </span>
          </span>
        </h1>

        <p
          data-testid="hero-subtitle"
          className="mb-6 max-w-[43.75rem] text-[1.0625rem] leading-normal text-muted text-pretty sm:text-[1.1875rem]"
        >
          {entries.length === 12 ? "A dozen" : entries.length} small tools
          for oddly specific problems: finding geocache
          power trails, stacking long exposures, load-testing your app,
          wallpapering your board game shelf.
        </p>

        <p className="mb-3 font-mono text-[0.8125rem] text-muted">
          $ nobuddy tools --list
        </p>

        {/* Every logo jumps to its card. */}
        <nav aria-label="All Buddies" className="flex flex-wrap gap-3.5">
          {entries.map(({ tool }) => (
            <a
              key={tool.slug}
              href={`#${tool.slug}`}
              aria-label={tool.name}
              title={tool.name}
              className="tray-tile block rounded-md"
              {...appColor(tool)}
            >
              <LogoTile tool={tool} size={46} />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
