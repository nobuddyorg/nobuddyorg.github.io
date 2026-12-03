export interface TechStackItem {
  name: string;
  url: string;
}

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
    <article className="on-panel flex h-full flex-col gap-[1.125rem] rounded-[1.125rem] border-2 border-panel bg-panel p-6 text-panel-ink sm:p-8">
      <span className="font-mono text-xs uppercase tracking-[0.08em] text-amber">
        Under the hood
      </span>
      <h3 className="font-display text-[1.375rem] font-extrabold leading-tight tracking-[-0.01em] sm:text-2xl">
        Built with
      </h3>
      <ul className="font-mono text-[0.9375rem]">
        {items.map(({ name, url }) => (
          <li key={name} className="border-b border-panel-line">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center text-panel-ink transition-colors [overflow-wrap:anywhere] hover:text-amber"
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-col items-start gap-3.5 pt-2">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={githubLabel}
          className="btn-primary border-amber shadow-none hover:shadow-none"
        >
          {githubText}
        </a>
      </div>
    </article>
  );
}
