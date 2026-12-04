// Renders a tool name so it can only wrap in front of "Buddy": a <wbr> is
// the single break opportunity ("PowerTrail" / "Buddy"), which is what keeps
// long names readable on a phone instead of breaking mid-word. It is an
// element, not a character, so the text search engines and copy-paste see
// stays the plain name ("PowerTrailBuddy"); a zero-width space here used to
// split the name in two for crawlers.
// With `accent`, the "Buddy" half takes the rust colour, like the wordmark.
export default function BuddyName({
  name,
  accent = false,
}: {
  name: string;
  accent?: boolean;
}) {
  const splitAt = name.length - "Buddy".length;
  if (!name.endsWith("Buddy") || splitAt <= 0) return <>{name}</>;

  return (
    <>
      {name.slice(0, splitAt)}
      <wbr />
      {accent ? <span className="text-accent">Buddy</span> : "Buddy"}
    </>
  );
}
