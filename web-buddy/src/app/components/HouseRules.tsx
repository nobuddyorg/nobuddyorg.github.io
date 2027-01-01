const rules = [
  {
    title: "Useful first, weird second.",
    body: "Every Buddy solves a real problem. If the interface makes you smile, that is a bonus.",
  },
  {
    title: "The stack follows the mood.",
    body: "Next.js, Kotlin, Rust, k6, even Groovy. If it is fun to build with, it is fair game.",
  },
  {
    title: "Fork it, run it, make it weird.",
    body: "Everything is self-contained and the code is on GitHub. No lock-in, no tracking. Fork it and make it yours.",
  },
  {
    title: "Still a hobby.",
    body: "No investors, no deadlines. Just less duct tape than it used to be.",
  },
];

export default function HouseRules() {
  return (
    <section
      aria-labelledby="house-rules-heading"
      className="on-panel bg-panel text-panel-ink"
    >
      <div className="mx-auto max-w-[72.75rem] px-4 py-14 sm:px-8 sm:py-[4.5rem]">
        <h2
          id="house-rules-heading"
          className="mb-9 font-display text-[2rem] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[2.5rem]"
        >
          House rules
        </h2>
        <ol className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {rules.map(({ title, body }, index) => (
            <li key={title} className="flex flex-col gap-2.5">
              <span aria-hidden="true" className="font-mono text-[0.8125rem] text-amber">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-[1.375rem] font-bold leading-tight">
                {title}
              </h3>
              <p className="text-[0.9375rem] leading-relaxed text-panel-muted">
                {body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
