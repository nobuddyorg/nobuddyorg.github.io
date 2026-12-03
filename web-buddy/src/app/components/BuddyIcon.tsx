import Image from "next/image";

// A Buddy icon on its plate. The icons have a dark outline baked in, so the
// plate stays light in the dark theme too; in the light theme it matches the
// card surface and disappears.
//
// `size` fixes the icon edge in px (the plate adds a small margin). For an
// icon that changes size with the screen, pass `sizeClasses` instead: one
// set of classes for the plate and one for the image.
export default function BuddyIcon({
  src,
  size,
  sizeClasses,
  dimmed = false,
  className = "",
}: {
  src: string;
  size: number;
  sizeClasses?: { plate: string; image: string };
  dimmed?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-xl bg-plate ${sizeClasses?.plate ?? ""} ${className}`}
      style={sizeClasses ? undefined : { width: size + 8, height: size + 8 }}
    >
      <Image
        src={src}
        // Decorative: the tool's name is always right next to its icon.
        alt=""
        width={size}
        height={size}
        className={`object-contain ${sizeClasses?.image ?? ""} ${dimmed ? "opacity-75 grayscale" : ""}`}
        style={sizeClasses ? undefined : { width: size, height: size }}
      />
    </span>
  );
}
