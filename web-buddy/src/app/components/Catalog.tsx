import Link from "next/link";
import {
  getCatalog,
  hasOwnPage,
  platformLabel,
  primaryAction,
  statusLabel,
  type CatalogEntry,
  type CatalogGroup,
} from "../tools/tools";
import BuddyIcon from "./BuddyIcon";
import BuddyName from "./BuddyName";

const chip =
  "rounded-md border-[1.5px] px-2 py-[3px] font-mono text-[0.6875rem] font-medium uppercase leading-snug tracking-[0.06em] text-foreground";

function Card({ tool, no }: CatalogEntry) {
  const ready = tool.status === "ready";
  const action = primaryAction(tool);
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <article
      id={tool.slug}
      data-testid={tool.status}
      // A grid, so the icon can sit beside the name on a phone without
      // squeezing the text under it: the icon takes the first two rows
      // (number and name), and the summary and actions run full width
      // below. From the small breakpoint up the icon takes every row.
      className={`grid scroll-mt-6 grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_auto_1fr_auto] gap-x-3.5 gap-y-1.5 rounded-2xl border-2 p-4 sm:gap-x-5 sm:gap-y-2 sm:p-[1.375rem] ${
        ready
          ? "border-line bg-surface"
          : "border-dashed border-dash bg-transparent"
      }`}
    >
      <BuddyIcon
        src={tool.logo}
        size={64}
        sizeClasses={{
          plate: "size-[3.25rem] sm:size-[4.5rem]",
          image: "size-11 sm:size-16",
        }}
        dimmed={!ready}
        className="row-span-2 self-center sm:row-span-4 sm:self-start"
      />

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="font-mono text-xs text-muted">No. {no}</span>
        <span
          className={`${chip} ${
            ready
              ? "border-line bg-amber-soft"
              : "border-dashed border-dash bg-transparent"
          }`}
        >
          {ready ? platformLabel(tool) : statusLabel(tool)}
        </span>
      </div>

      {/* min-w-0 on the text cells lets them shrink below their longest
          word instead of pushing the card wider than the screen. */}
      <h3 className="min-w-0 self-center font-display text-xl font-extrabold leading-tight tracking-[-0.01em] [overflow-wrap:break-word] sm:text-2xl">
        <BuddyName name={tool.name} accent />
      </h3>

      <p className="col-span-2 min-w-0 self-start pt-1 text-[0.9375rem] leading-normal text-muted [overflow-wrap:break-word] text-pretty sm:col-span-1 sm:col-start-2 sm:pt-0">
        {tool.summary}
      </p>

      <div className="col-span-2 flex min-w-0 flex-wrap items-center gap-x-5 gap-y-1 pt-1 sm:col-span-1 sm:col-start-2 sm:pt-1.5">
        {ready && (
          <a
            href={action.href}
            {...external}
            aria-label={`${action.label}: ${tool.name}`}
            className="btn-primary"
          >
            {action.label}
          </a>
        )}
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
            {...external}
            aria-label={`Follow ${tool.name} on GitHub`}
            className="text-link"
          >
            Follow on GitHub
          </a>
        )}
      </div>
    </article>
  );
}

function Group({ id, title, blurb, entries }: CatalogGroup) {
  const first = entries[0].no;
  const last = entries[entries.length - 1].no;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-4 border-t-2 border-line"
    >
      <div className="mx-auto flex max-w-[81.5rem] flex-col gap-x-12 gap-y-5 px-4 py-8 sm:gap-y-6 sm:px-8 sm:py-12 lg:flex-row">
        <div className="flex flex-col gap-2 lg:w-[15.625rem] lg:shrink-0">
          <span className="font-mono text-xs uppercase tracking-[0.06em] text-accent">
            No. {first === last ? first : `${first}–${last}`}
          </span>
          <h2
            id={`${id}-heading`}
            className="font-display text-[1.625rem] font-extrabold leading-[1.1] tracking-[-0.015em] sm:text-3xl"
          >
            {title}
          </h2>
          <p className="text-[0.9375rem] leading-normal text-muted">{blurb}</p>
        </div>

        <div className="grid min-w-0 flex-1 grid-cols-1 gap-3 sm:gap-5 md:grid-cols-2">
          {entries.map((entry) => (
            <Card key={entry.tool.slug} {...entry} />
          ))}
        </div>
      </div>
    </section>
  );
}

// The whole collection, grouped by where a Buddy runs. Rendered on the home
// page, under the hero. Its id is what "/#tools" links jump to.
export default function Catalog() {
  return (
    <div id="tools">
      {getCatalog().map((group) => (
        <Group key={group.id} {...group} />
      ))}
    </div>
  );
}
