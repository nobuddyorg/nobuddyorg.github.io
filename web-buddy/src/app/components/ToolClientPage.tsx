import type { ReactNode } from "react";
import Link from "next/link";
import {
  accessLabels,
  appColor,
  getCatalog,
  getCatalogEntries,
  hasOwnPage,
  primaryAction,
  statusLabel,
  type Tool,
} from "../tools/tools";
import BuddyName from "./BuddyName";
import LogoTile from "./LogoTile";
import ToolScreenshots, { type ToolScreenshot } from "./ToolScreenshots";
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
  "mb-5 font-display text-[1.625rem] font-extrabold leading-[1.15] tracking-[-0.015em] sm:text-[2rem]";

// The one layout of every details page: a single centred column, all of it in
// the order a visitor needs it. What only matters once you want to use the
// tool (setup, limits, stack) is folded away at the end.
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
  highlightsTitle = "Highlights",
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

  const facts = [
    { label: "Works on", value: tool.platform },
    ...(tool.installable
      ? [{ label: "Install", value: "Optional, on your phone" }]
      : []),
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
    <main
      className="mx-auto flex max-w-[52rem] flex-col gap-14 px-4 pb-14 pt-3 sm:gap-16 sm:px-8 sm:pt-5"
      {...appColor(tool)}
    >
      <section aria-labelledby="tool-heading" className="min-w-0">
        <Link
          href={`/#${tool.slug}`}
          className="text-link mb-3 font-mono text-[0.8125rem] font-medium"
        >
          ← The Buddy Compendium
        </Link>
        <LogoTile tool={tool} size={64} className="mb-4" />
        <p className="mb-2 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-accent">
          No. {no} · {groupTitle}
        </p>
        <h1
          id="tool-heading"
          data-testid="tool-heading"
          className="mb-4 font-display text-[clamp(2.25rem,10.6vw,3.75rem)] font-extrabold leading-[1.15] tracking-[-0.03em] [overflow-wrap:break-word]"
        >
          <BuddyName name={title} />
        </h1>
        {tool.tagline && (
          <p className="mb-4 font-display text-xl font-bold leading-snug [overflow-wrap:break-word] sm:text-2xl">
            {tool.tagline}.
          </p>
        )}
        {notice && (
          <p className="mb-5 rounded border-2 border-dashed border-dash px-4 py-3 leading-relaxed [overflow-wrap:break-word] [&_strong]:font-semibold">
            {notice}
          </p>
        )}
        <div className="prose-buddy mb-7 leading-relaxed text-muted sm:text-[1.0625rem]">
          {description}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <a
            href={action.href}
            {...external}
            className="btn-primary btn-app btn-lg"
          >
            {action.label}
          </a>
          {!actionIsRepo && (
            <a href={githubUrl} {...external} className="btn-secondary btn-lg">
              Source on GitHub
            </a>
          )}
        </div>
      </section>

      <section aria-label="At a glance">
        <dl className="grid grid-cols-2 gap-0.5 overflow-hidden rounded border-2 border-line bg-line sm:grid-cols-3">
          {facts.map(({ label, value }, i) => (
            <div
              key={label}
              className={`flex min-w-0 flex-col gap-1.5 bg-surface px-4 py-3.5 ${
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
      </section>

      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className={sectionHeading}>
          What it does
        </h2>
        <ToolScreenshots
          screenshots={screenshots}
          imageDir={imageDir}
          media={media}
        />
      </section>

      {highlights.length > 0 && (
        <section aria-labelledby="highlights-heading">
          <h2 id="highlights-heading" className={sectionHeading}>
            {highlightsTitle}
          </h2>
          <ul className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
            {highlights.map(({ title: highlightTitle, text }) => (
              <li key={highlightTitle} className="min-w-0">
                <h3 className="mb-1 font-display text-lg font-bold leading-snug text-app-ink [overflow-wrap:break-word]">
                  {highlightTitle}
                </h3>
                <p className="leading-relaxed text-muted [overflow-wrap:break-word] text-pretty">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {needs.length > 0 && (
        <section aria-labelledby="needs-heading">
          <h2 id="needs-heading" className={sectionHeading}>
            What you need
          </h2>
          <BulletList items={needs} />
        </section>
      )}

      <div className="border-b-2 border-rule">
        {steps.length > 0 && (
          <Disclosure id="start-heading" title="Get started">
            <ol className="flex min-w-0 flex-col gap-6">
              {steps.map(({ title: stepTitle, text, code }, i) => (
                <li key={stepTitle} className="flex min-w-0 gap-4">
                  <span
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-app font-mono text-sm font-bold text-[var(--on-app)]"
                  >
                    {i + 1}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5 pt-1">
                    <h3 className="font-display text-lg font-bold leading-snug [overflow-wrap:break-word]">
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
          </Disclosure>
        )}

        {notes.length > 0 && (
          <Disclosure id="notes-heading" title="Good to know">
            <BulletList items={notes} />
          </Disclosure>
        )}

        <Disclosure id="stack-heading" title="Tech stack">
          <ToolTechStack
            items={techStack}
            githubUrl={githubUrl}
            githubLabel={githubLabel}
            githubText={githubText}
          />
        </Disclosure>
      </div>

      {(previous || next) && (
        <nav
          aria-label="Neighbouring entries"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {previous ? (
            <NeighbourLink
              label={`← No. ${previous.no}`}
              tool={previous.tool}
            />
          ) : (
            <span className="hidden sm:block" />
          )}
          {next && (
            <NeighbourLink label={`No. ${next.no} →`} tool={next.tool} alignEnd />
          )}
        </nav>
      )}
    </main>
  );
}

// A section that starts folded. <details> needs no JavaScript, and the
// browser opens it by itself when a search on the page finds something in it.
function Disclosure({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id}>
      <details className="disclosure border-t-2 border-rule">
        <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 py-3 hover:text-app-ink">
          <h2
            id={id}
            className="font-display text-xl font-extrabold leading-tight tracking-[-0.01em] sm:text-2xl"
          >
            {title}
          </h2>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="disclosure-arrow size-6 shrink-0 text-app-ink"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 9l7 7 7-7" />
          </svg>
        </summary>
        <div className="pb-8 pt-2">{children}</div>
      </details>
    </section>
  );
}

function BulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => (
        <li key={i} className="flex min-w-0 gap-3 leading-relaxed">
          <span
            aria-hidden="true"
            className="mt-[0.6em] size-2 shrink-0 rounded-full bg-app-ink"
          />
          <span className="prose-buddy min-w-0">{item}</span>
        </li>
      ))}
    </ul>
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

// The fact strip is two columns on a phone and three above that. When the
// last row isn't full, the last cell stretches across the rest of it, so the
// strip never ends in an empty block.
function lastFactSpan(count: number): string {
  const phone = count % 2 === 1 ? "col-span-2" : "";
  const wide =
    count % 3 === 1
      ? "sm:col-span-3"
      : count % 3 === 2
        ? "sm:col-span-2"
        : "sm:col-span-1";
  return `${phone} ${wide}`;
}

function NeighbourLink({
  label,
  tool,
  alignEnd = false,
}: {
  label: string;
  tool: Tool;
  alignEnd?: boolean;
}) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className={`flex min-w-0 flex-col gap-1.5 rounded border-2 border-line bg-surface px-5 py-4 transition-colors hover:border-app-ink ${
        alignEnd ? "sm:items-end sm:text-right" : ""
      }`}
      {...appColor(tool)}
    >
      <span className="font-mono text-xs uppercase tracking-[0.06em] text-muted">
        {label}
      </span>
      <span className="max-w-full font-display text-[1.375rem] font-extrabold leading-tight tracking-[-0.01em] [overflow-wrap:break-word]">
        <BuddyName name={tool.name} />
      </span>
    </Link>
  );
}
