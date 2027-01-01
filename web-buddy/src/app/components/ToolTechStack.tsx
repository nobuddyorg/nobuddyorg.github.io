export interface TechStackItem {
  name: string;
  url: string;
}

// The stack as a compact row of links, and the way to the code itself.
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
    <div className="flex flex-col items-start gap-5">
      <ul className="flex flex-wrap gap-2.5">
        {items.map(({ name, url }) => (
          <li key={name}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded border border-dash px-3.5 font-mono text-[0.9375rem] transition-colors hover:border-app-ink hover:text-app-ink"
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
        className="btn-secondary py-2"
      >
        {githubText}
      </a>
    </div>
  );
}
