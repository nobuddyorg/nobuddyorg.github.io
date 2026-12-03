// Renders a tool name so it can only wrap in front of "Buddy": a zero-width
// space is the single break opportunity ("PowerTrail" / "Buddy"), which is
// what keeps long names readable on a phone instead of breaking mid-word.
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
      {"​"}
      {accent ? <span className="text-accent">Buddy</span> : "Buddy"}
    </>
  );
}
