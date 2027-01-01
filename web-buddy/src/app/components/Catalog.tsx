import Link from "next/link";
import {
  appColor,
  getCatalog,
  hasOwnPage,
  platformLabel,
  statusLabel,
  type CatalogEntry,
  type CatalogGroup,
} from "../tools/tools";
import AppImage from "./AppImage";
import BuddyName from "./BuddyName";
import LogoTile from "./LogoTile";

// A tool you can use: its screenshot, its logo over the picture's bottom
// edge, and what it is. The link is on the name and stretched over the whole
// card, so a screen reader hears a short link and a thumb gets a big one.
function ShotCard({ entry, first }: { entry: CatalogEntry; first: boolean }) {
  const { tool, no } = entry;

  return (
    <article
      id={tool.slug}
      data-testid={tool.status}
      className="group relative min-w-0 scroll-mt-6 pr-1.5"
      {...appColor(tool)}
    >
      {tool.shot && (
        <AppImage
          src={tool.shot.src}
          alt={tool.shot.alt}
          sizes="(min-width: 1164px) 530px, (min-width: 768px) 46vw, 94vw"
          eager={first}
          // Whole on a phone. Side by side, every picture is cut to the same
          // height, keeping its top left corner.
          className="app-shot h-auto w-full md:aspect-[5/3] md:object-cover md:object-left-top"
        />
      )}
      <LogoTile tool={tool} size={56} className="relative -mt-7 ml-4" />

      <h3 className="mb-1 mt-3 font-display text-2xl font-extrabold leading-tight tracking-[-0.01em] [overflow-wrap:break-word]">
        <Link
          href={`/tools/${tool.slug}`}
          className="decoration-2 underline-offset-4 after:absolute after:inset-0 after:content-[''] group-hover:underline"
        >
          <BuddyName name={tool.name} />
        </Link>
      </h3>
      <p className="mb-1.5 text-[0.9375rem] leading-normal text-muted [overflow-wrap:break-word] text-pretty">
        {tool.summary}
      </p>
      <p className="font-mono text-[0.6875rem] uppercase leading-snug tracking-[0.09em] text-muted">
        {no} · {platformLabel(tool)}
      </p>
    </article>
  );
}

// A tool that isn't on offer (yet, or any more): small, dashed, no picture.
function SmallCard({ tool, no }: CatalogEntry) {
  return (
    <article
      id={tool.slug}
      data-testid={tool.status}
      className="grid min-w-0 scroll-mt-6 grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_auto_1fr_auto] gap-x-3.5 gap-y-1.5 rounded border-2 border-dashed border-dash p-4"
      {...appColor(tool)}
    >
      <LogoTile tool={tool} size={46} className="row-span-2 self-center" />

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="font-mono text-xs text-muted">No. {no}</span>
        <span className="rounded-md border-[1.5px] border-dashed border-dash px-2 py-[3px] font-mono text-[0.6875rem] font-medium uppercase leading-snug tracking-[0.06em]">
          {statusLabel(tool)}
        </span>
      </div>

      {/* min-w-0 on the text cells lets them shrink below their longest
          word instead of pushing the card wider than the screen. */}
      <h3 className="min-w-0 self-center font-display text-xl font-extrabold leading-tight tracking-[-0.01em] [overflow-wrap:break-word]">
        <BuddyName name={tool.name} />
      </h3>

      <p className="col-span-2 min-w-0 self-start pt-1 text-[0.9375rem] leading-normal text-muted [overflow-wrap:break-word] text-pretty">
        {tool.summary}
      </p>

      <div className="col-span-2">
        {hasOwnPage(tool) ? (
          <Link
            href={`/tools/${tool.slug}`}
            aria-label={`${tool.name} details`}
            className="text-link"
          >
            Details
          </Link>
        ) : (
          <a
            href={tool.github}
            target="_blank"
            rel="noopener noreferrer"
            // Starts with the visible text, so voice control finds it.
            aria-label={`Follow on GitHub: ${tool.name}`}
            className="text-link"
          >
            Follow on GitHub
          </a>
        )}
      </div>
    </article>
  );
}

function Group({
  id,
  title,
  blurb,
  entries,
  first,
}: CatalogGroup & { first: boolean }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-[72.75rem] scroll-mt-4 px-4 pb-10 sm:px-8 sm:pb-14"
    >
      <div className="mb-6 border-t-2 border-divider pt-8">
        <h2
          id={`${id}-heading`}
          className="font-display text-[1.75rem] font-extrabold leading-[1.2] tracking-[-0.015em] text-accent md:text-[2.125rem]"
        >
          {title}
        </h2>
        <p className="mt-1 text-[0.9375rem] leading-normal text-muted">
          {blurb}
        </p>
      </div>

      {id === "offshelf" ? (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-7">
          {entries.map((entry) => (
            <SmallCard key={entry.tool.slug} {...entry} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 md:gap-y-12">
          {entries.map((entry, i) => (
            <ShotCard
              key={entry.tool.slug}
              entry={entry}
              first={first && i === 0}
            />
          ))}
        </div>
      )}
    </section>
  );
}

// The whole collection, grouped by where a Buddy runs. Rendered on the home
// page, under the hero. Its id is what "/#tools" links jump to.
export default function Catalog() {
  return (
    <div id="tools">
      {getCatalog().map((group, i) => (
        <Group key={group.id} {...group} first={i === 0} />
      ))}
    </div>
  );
}
