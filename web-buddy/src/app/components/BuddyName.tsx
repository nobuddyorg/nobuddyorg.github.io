// Renders a tool name so it can only wrap in front of "Buddy": a <wbr> is
// the single break opportunity ("PowerTrail" / "Buddy"), which is what keeps
// long names readable on a phone instead of breaking mid-word. It is an
// element, not a character, so the text search engines and copy-paste see
// stays the plain name ("PowerTrailBuddy"); a zero-width space here used to
// split the name in two for crawlers.
// The look is the apps' own: the first half underlined, "Buddy" in colour. It
// takes the app's colour, so this has to sit inside an element with
// appColor(tool). Inside a hovered `group`, the line runs on under "Buddy".
const line = "border-b-[length:max(2px,0.06em)] pb-[0.02em]";

export default function BuddyName({ name }: { name: string }) {
  const splitAt = name.length - "Buddy".length;
  if (!name.endsWith("Buddy") || splitAt <= 0) return <>{name}</>;

  return (
    <>
      <span className={`${line} border-current`}>{name.slice(0, splitAt)}</span>
      <wbr />
      <span
        className={`${line} border-transparent text-app-ink group-hover:border-current`}
      >
        Buddy
      </span>
    </>
  );
}
