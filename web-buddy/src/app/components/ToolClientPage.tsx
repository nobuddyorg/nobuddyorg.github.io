import type { ReactNode } from "react";
import Link from "next/link";
import {
  accessLabels,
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

// One step on the way from nothing to first use. `code` is shown as a
// copyable block: use it for commands, never for prose.
export interface ToolStep {
  title: string;
  text: ReactNode;
  code?: string;
}

// Something the tool can do that has no screenshot of its own.
export interface ToolHighlight {
  title: string;
  text: string;
}

interface ToolClientPageProps {
  title: string;
  githubUrl: string;
  githubLabel: string;
  githubText: string;
  liveUrl?: string;
  // Something to know before pressing the button, such as "Discontinued".
  // Stays above the button on every screen size.
  notice?: ReactNode;
  description: ReactNode;
  imageDir: string;
  screenshots: ToolScreenshot[];
  media: "image" | "video";
  techStack: TechStackItem[];
  // What has to be in place before the first step.
  needs?: string[];
  steps?: ToolStep[];
  highlights?: ToolHighlight[];
  // Heading for the highlights; a retired tool has no "can do".
  highlightsTitle?: string;
  // Limits, privacy facts and caveats, one per entry.
  notes?: ReactNode[];
}

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const sectionHeading =
  "mb-8 font-display text-[2rem] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[2.5rem]";

export default function ToolClientPage({
  title,
  githubUrl,
  githubLabel,
  githubText,
  notice,
  description,
  imageDir,
  screenshots,
  media,
  techStack,
  needs = [],
  steps = [],
  highlights = [],
  highlightsTitle = "More it can do",
  notes = [],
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
    ...(tool.access
      ? [{ label: "Access", value: accessLabels[tool.access] }]
      : []),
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
          <div className="flex min-w-0 flex-col items-start lg:flex-[1.15_1_27.5rem]">
            <BuddyIcon src={tool.logo} size={80} className="mb-5" />
            <p className="mb-2.5 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-accent">
              No. {no} · {groupTitle}
            </p>
            <h1
              id="tool-heading"
              data-testid="tool-heading"
              className="mb-3.5 max-w-full font-display text-[clamp(2.25rem,10.6vw,4.5rem)] font-extrabold leading-none tracking-[-0.03em] [overflow-wrap:break-word] lg:text-[clamp(2.75rem,5vw,4.5rem)]"
            >
              <BuddyName name={title} accent />
            </h1>
            {tool.tagline && (
              <p className="mb-4 font-display text-xl font-bold leading-snug [overflow-wrap:break-word] sm:text-2xl">
                {tool.tagline}.
              </p>
            )}
            {notice && (
              <p className="mb-5 max-w-full rounded-xl border-2 border-dashed border-dash px-4 py-3 text-base leading-relaxed [overflow-wrap:break-word] sm:text-[1.0625rem] lg:mb-3 [&_strong]:font-semibold">
                {notice}
              </p>
            )}
            {/* Below the desktop breakpoint the text goes under the buttons:
                a long description would push them off a phone's screen. */}
            <div className="prose-buddy max-w-full text-base leading-relaxed text-muted max-lg:order-1 sm:text-[1.0625rem] lg:mb-7">
              {description}
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 max-lg:mb-7">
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
            <figure className="flex min-w-0 flex-col gap-3.5 lg:flex-[1_1_26rem]">
              <ToolMedia
                shot={lead}
                imageDir={imageDir}
                media={media}
                eager
                className="rounded-[1.125rem] border-2 shadow-[6px_6px_0_var(--amber)] sm:shadow-[8px_8px_0_var(--amber)]"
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

      {(steps.length > 0 || needs.length > 0) && (
        <section aria-labelledby="start-heading">
          <div className="mx-auto max-w-[81.5rem] px-4 pb-14 sm:px-8 sm:pb-[4.5rem]">
            <h2 id="start-heading" className={sectionHeading}>
              Get started
            </h2>
            <div className="grid grid-cols-1 items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
              {steps.length > 0 && (
                <ol className="flex min-w-0 flex-col gap-6">
                  {steps.map(({ title: stepTitle, text, code }, i) => (
                    <li key={stepTitle} className="flex min-w-0 gap-4">
                      <span
                        aria-hidden="true"
                        className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-line bg-amber-soft font-mono text-sm font-bold"
                      >
                        {i + 1}
                      </span>
                      <div className="flex min-w-0 flex-1 flex-col gap-1.5 pt-1">
                        <h3 className="font-display text-lg font-bold leading-snug [overflow-wrap:break-word] sm:text-xl">
                          {stepTitle}
                        </h3>
                        <div className="prose-buddy leading-relaxed text-muted">
                          {text}
                        </div>
                        {code && <CodeBlock code={code} />}
                      </div>
                    </li>
                  ))}
                </ol>
              )}
              {needs.length > 0 && (
                <aside
                  aria-labelledby="needs-heading"
                  className="flex min-w-0 flex-col gap-3 rounded-2xl border-2 border-dashed border-dash p-5 sm:p-6"
                >
                  <h3
                    id="needs-heading"
                    className="font-mono text-xs uppercase tracking-[0.06em] text-accent"
                  >
                    What you need
                  </h3>
                  <ul className="flex flex-col gap-2.5">
                    {needs.map((need) => (
                      <li
                        key={need}
                        className="flex gap-3 leading-snug [overflow-wrap:break-word]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.45em] size-2 shrink-0 rounded-full bg-amber"
                        />
                        <span className="min-w-0">{need}</span>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          </div>
        </section>
      )}

      <ToolScreenshots screenshots={rest} imageDir={imageDir} media={media} />

      {highlights.length > 0 && (
        <section aria-labelledby="more-heading">
          <div className="mx-auto max-w-[81.5rem] px-4 pb-14 sm:px-8 sm:pb-[4.5rem]">
            <h2 id="more-heading" className={sectionHeading}>
              {highlightsTitle}
            </h2>
            <ul className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {highlights.map(({ title: highlightTitle, text }) => (
                <li
                  key={highlightTitle}
                  className="flex min-w-0 flex-col gap-1.5 border-t-2 border-rule pt-4"
                >
                  <h3 className="font-display text-lg font-bold leading-snug [overflow-wrap:break-word]">
                    {highlightTitle}
                  </h3>
                  <p className="leading-relaxed text-muted [overflow-wrap:break-word] text-pretty">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {notes.length > 0 && (
        <section aria-labelledby="notes-heading">
          <div className="mx-auto max-w-[81.5rem] px-4 pb-14 sm:px-8 sm:pb-[4.5rem]">
            <div className="flex flex-col gap-4 rounded-2xl border-2 border-dashed border-dash p-5 sm:p-7">
              <h2
                id="notes-heading"
                className="font-display text-[1.375rem] font-extrabold leading-tight tracking-[-0.01em] sm:text-2xl"
              >
                Good to know
              </h2>
              <ul className="grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-2">
                {notes.map((note, i) => (
                  <li
                    key={i}
                    className="flex min-w-0 gap-3 leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.6em] size-2 shrink-0 rounded-full bg-amber"
                    />
                    <span className="prose-buddy min-w-0">{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <ToolTechStack
        items={techStack}
        githubUrl={githubUrl}
        githubLabel={githubLabel}
        githubText={githubText}
      />

      {(previous || next) && (
        <nav aria-label="Neighbouring entries">
          <div className="mx-auto grid max-w-[81.5rem] grid-cols-1 gap-5 px-4 py-12 sm:grid-cols-2 sm:px-8 sm:py-14">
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

// A command to copy. Long lines scroll inside the block instead of making
// the page wider than the screen; tabIndex makes that scroll reachable by
// keyboard.
function CodeBlock({ code }: { code: string }) {
  return (
    <pre
      tabIndex={0}
      className="on-panel mt-1.5 max-w-full overflow-x-auto rounded-xl border-2 border-panel bg-panel px-4 py-3 font-mono text-sm leading-relaxed text-panel-ink"
    >
      <code>{code}</code>
    </pre>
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
