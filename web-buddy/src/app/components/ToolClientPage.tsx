import type { ReactNode } from "react";
import Link from "next/link";
import {
  getCatalog,
  getCatalogEntries,
  hasOwnPage,
  primaryAction,
  statusLabel,
} from "../tools/tools";
import BuddyIcon from "./BuddyIcon";
import BuddyName from "./BuddyName";
import ToolScreenshots, {
  ToolMedia,
  shotTitle,
  type ToolScreenshot,
} from "./ToolScreenshots";
import ToolTechStack, { type TechStackItem } from "./ToolTechStack";

interface ToolClientPageProps {
  title: string;
  githubUrl: string;
  githubLabel: string;
  githubText: string;
  liveUrl?: string;
  description: ReactNode;
  imageDir: string;
  screenshots: ToolScreenshot[];
  media: "image" | "video";
  techStack: TechStackItem[];
}

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function ToolClientPage({
  title,
  githubUrl,
  githubLabel,
  githubText,
  description,
  imageDir,
  screenshots,
  media,
  techStack,
}: ToolClientPageProps) {
  const entries = getCatalogEntries();
  const entry = entries.find(({ tool }) => tool.name === title);
  if (!entry) {
    throw new Error(`No catalog entry for tool page "${title}"`);
  }
  const { tool, no, group } = entry;
  const groupTitle = getCatalog().find(({ id }) => id === group)!.title;

  const action = primaryAction(tool);
  const actionIsRepo = action.href === githubUrl;

  const [lead, ...rest] = screenshots;

  const facts = [
    { label: "Works on", value: tool.platform },
    { label: "Status", value: statusLabel(tool) },
    { label: "Source", value: "Open source" },
    ...(tool.facts ?? []),
  ];

  // Previous and next entry, skipping the ones that have no page of their own.
  const paged = entries.filter((candidate) => hasOwnPage(candidate.tool));
  const index = paged.findIndex((candidate) => candidate.tool.slug === tool.slug);
  const previous = index > 0 ? paged[index - 1] : undefined;
  const next = index < paged.length - 1 ? paged[index + 1] : undefined;

  return (
    <main>
      <div className="mx-auto max-w-[81.5rem] px-4 pt-3 sm:px-8 sm:pt-5">
        <Link
          href={`/#${tool.slug}`}
          className="text-link font-mono text-[0.8125rem] font-medium"
        >
          ← The Buddy Compendium
        </Link>
      </div>

      <section aria-labelledby="tool-heading">
        <div className="mx-auto flex max-w-[81.5rem] flex-col gap-x-14 gap-y-9 px-4 pb-12 pt-4 sm:px-8 sm:pb-14 lg:flex-row lg:items-center">
          {/* min-w-0 on both columns: without it a long word or a wide
              picture would stretch the row past the screen edge. */}
          <div className="flex min-w-0 flex-col items-start lg:flex-[1_1_27.5rem]">
            <BuddyIcon src={tool.logo} size={80} className="mb-5" />
            <p className="mb-2.5 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-accent">
              No. {no} · {groupTitle}
            </p>
            <h1
              id="tool-heading"
              data-testid="tool-heading"
              className="mb-3.5 max-w-full font-display text-[clamp(2.25rem,11vw,4.5rem)] font-extrabold leading-none tracking-[-0.03em] [overflow-wrap:break-word] lg:text-[clamp(2.75rem,5vw,4.5rem)]"
            >
              <BuddyName name={title} accent />
            </h1>
            {tool.tagline && (
              <p className="mb-4 font-display text-xl font-bold leading-snug [overflow-wrap:break-word] sm:text-2xl">
                {tool.tagline}.
              </p>
            )}
            <div className="prose-buddy mb-7 max-w-full text-base leading-relaxed text-muted sm:text-[1.0625rem]">
              {description}
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <a
                href={action.href}
                {...external}
                className="btn-primary btn-lg"
              >
                {action.label}
              </a>
              {!actionIsRepo && (
                <a
                  href={githubUrl}
                  {...external}
                  className="btn-secondary btn-lg"
                >
                  Source on GitHub
                </a>
              )}
            </div>
          </div>

          {lead && (
            <figure className="flex min-w-0 flex-col gap-3.5 lg:flex-[1.25_1_30rem]">
              <ToolMedia
                shot={lead}
                imageDir={imageDir}
                media={media}
                eager
                className="rounded-[1.125rem] shadow-[6px_6px_0_var(--amber)] sm:shadow-[8px_8px_0_var(--amber)]"
              />
              <figcaption className="pr-2 text-[0.9375rem] leading-normal text-muted [overflow-wrap:break-word]">
                <h2 className="mb-1 font-display text-lg font-bold leading-snug text-foreground">
                  {shotTitle(lead)}
                </h2>
                {lead.text}
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      <section aria-label="At a glance">
        <div className="mx-auto max-w-[81.5rem] px-4 pb-14 sm:px-8 sm:pb-[4.5rem]">
          <dl className="grid grid-cols-2 gap-0.5 overflow-hidden rounded-2xl border-2 border-line bg-line sm:grid-cols-3 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
            {facts.map(({ label, value }, i) => (
              <div
                key={label}
                className={`flex min-w-0 flex-col gap-1.5 bg-surface px-4 py-4 sm:px-5 sm:py-[1.125rem] ${
                  i === facts.length - 1 ? lastFactSpan(facts.length) : ""
                }`}
              >
                <dt className="font-mono text-xs uppercase tracking-[0.06em] text-accent">
                  {label}
                </dt>
                <dd className="font-semibold leading-snug [overflow-wrap:break-word]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ToolScreenshots screenshots={rest} imageDir={imageDir} media={media}>
        <ToolTechStack
          items={techStack}
          githubUrl={githubUrl}
          githubLabel={githubLabel}
          githubText={githubText}
        />
      </ToolScreenshots>

      {(previous || next) && (
        <nav aria-label="Neighbouring entries">
          <div className="mx-auto grid max-w-[81.5rem] grid-cols-1 gap-5 px-4 pb-14 sm:grid-cols-2 sm:px-8 sm:pb-[4.5rem]">
            {previous ? (
              <NeighbourLink
                label={`← No. ${previous.no}`}
                name={previous.tool.name}
                slug={previous.tool.slug}
              />
            ) : (
              <span className="hidden sm:block" />
            )}
            {next && (
              <NeighbourLink
                label={`No. ${next.no} →`}
                name={next.tool.name}
                slug={next.tool.slug}
                alignEnd
              />
            )}
          </div>
        </nav>
      )}
    </main>
  );
}

// The fact strip is two columns on a phone and three on a tablet. When the
// last row isn't full, the last cell stretches across the rest of it, so the
// strip never ends in an empty block. From the desktop breakpoint up, all
// facts share one row and every cell is one column again.
function lastFactSpan(count: number): string {
  const phone = count % 2 === 1 ? "col-span-2" : "";
  const tablet =
    count % 3 === 1
      ? "sm:col-span-3"
      : count % 3 === 2
        ? "sm:col-span-2"
        : "sm:col-span-1";
  return `${phone} ${tablet} lg:col-span-1`;
}

function NeighbourLink({
  label,
  name,
  slug,
  alignEnd = false,
}: {
  label: string;
  name: string;
  slug: string;
  alignEnd?: boolean;
}) {
  return (
    <Link
      href={`/tools/${slug}`}
      className={`flex min-w-0 flex-col gap-1.5 rounded-2xl border-2 border-line bg-surface px-6 py-5 transition-colors hover:bg-amber-soft ${
        alignEnd ? "sm:items-end sm:text-right" : ""
      }`}
    >
      <span className="font-mono text-xs uppercase tracking-[0.06em] text-muted">
        {label}
      </span>
      <span className="max-w-full font-display text-[1.375rem] font-extrabold leading-tight tracking-[-0.01em] [overflow-wrap:break-word]">
        <BuddyName name={name} accent />
      </span>
    </Link>
  );
}
