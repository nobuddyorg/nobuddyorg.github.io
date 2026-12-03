export interface TechStackItem {
  name: string;
  url: string;
}

// The stack as a compact band of links: it is a footnote for the curious,
// so it shouldn't take as much room as a feature does.
export default function ToolTechStack({
  items,
  githubUrl,
  githubLabel,
  githubText,
}: {
  items: TechStackItem[];
  githubUrl: string;
  githubLabel: string;
  githubText: string;
}) {
  return (
    <section
      aria-labelledby="stack-heading"
      className="on-panel bg-panel text-panel-ink"
    >
      <div className="mx-auto flex max-w-[81.5rem] flex-col gap-5 px-4 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-amber">
            Under the hood
          </span>
          <h2
            id="stack-heading"
            className="font-display text-[1.625rem] font-extrabold leading-tight tracking-[-0.015em] sm:text-3xl"
          >
            Built with
          </h2>
        </div>
        <ul className="flex flex-wrap gap-x-2.5 gap-y-2.5">
          {items.map(({ name, url }) => (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg border border-panel-line px-3.5 font-mono text-[0.9375rem] text-panel-ink transition-colors hover:border-amber hover:text-amber"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={githubLabel}
          className="btn-primary self-start border-amber shadow-none hover:shadow-none"
        >
          {githubText}
        </a>
      </div>
    </section>
  );
}
