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
      // Stacks the icon above the text on a phone: beside it, the text
      // column would be too narrow for the longer names.
      className={`flex scroll-mt-6 flex-col gap-4 rounded-2xl border-2 p-5 sm:flex-row sm:gap-5 sm:p-[1.375rem] ${
        ready
          ? "border-line bg-surface"
          : "border-dashed border-dash bg-transparent"
      }`}
    >
      <BuddyIcon src={tool.logo} size={64} dimmed={!ready} />

      {/* min-w-0 lets this column shrink below its longest word instead of
          pushing the card wider than the screen. */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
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

        <h3 className="font-display text-[1.375rem] font-extrabold leading-tight tracking-[-0.01em] [overflow-wrap:break-word] sm:text-2xl">
          <BuddyName name={tool.name} accent />
        </h3>

        <p className="text-[0.9375rem] leading-normal text-muted [overflow-wrap:break-word] text-pretty">
          {tool.summary}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-1.5">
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
      <div className="mx-auto flex max-w-[81.5rem] flex-col gap-x-12 gap-y-6 px-4 py-10 sm:px-8 sm:py-12 lg:flex-row">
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

        <div className="grid min-w-0 flex-1 grid-cols-1 gap-5 md:grid-cols-2">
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
