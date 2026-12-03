import Image from "next/image";

// A Buddy icon on its plate. The icons have a dark outline baked in, so the
// plate stays light in the dark theme too; in the light theme it matches the
// card surface and disappears.
export default function BuddyIcon({
  src,
  size,
  dimmed = false,
  className = "",
}: {
  src: string;
  // Rendered icon edge in px; the plate adds a small margin around it.
  size: number;
  dimmed?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-xl bg-plate ${className}`}
      style={{ width: size + 8, height: size + 8 }}
    >
      <Image
        src={src}
        // Decorative: the tool's name is always right next to its icon.
        alt=""
        width={size}
        height={size}
        className={`object-contain ${dimmed ? "opacity-75 grayscale" : ""}`}
        style={{ width: size, height: size }}
      />
    </span>
  );
}
