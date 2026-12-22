import Image from "next/image";
import AnimatedClip from "./AnimatedClip";

export interface ToolScreenshot {
  src: string;
  // Describes the picture. Also used as the heading when `title` is unset.
  alt: string;
  // Short heading for the feature, where `alt` is a full sentence.
  title?: string;
  text: string;
}

// Shared by every picture. Border widths and radius are left to the caller:
// of two classes for the same property, the later one in the stylesheet
// wins, so a caller could not reliably override them.
const frame = "block h-auto w-full border-line bg-surface";

export function shotTitle(shot: ToolScreenshot): string {
  return shot.title ?? shot.alt;
}

// One screenshot or clip, shown whole: the pictures come in many aspect
// ratios, so nothing is cropped to a fixed frame. A still picture links to
// its full-size file, because a screenshot scaled down to fit beside its
// text is often too small to read.
export function ToolMedia({
  shot,
  imageDir,
  media,
  eager = false,
  className = "",
}: {
  shot: ToolScreenshot;
  imageDir: string;
  media: "image" | "video";
  eager?: boolean;
  className?: string;
}) {
  if (media === "video") {
    return (
      <AnimatedClip
        src={`${imageDir}/${shot.src}.mp4`}
        poster={`${imageDir}/${shot.src}-poster.jpg`}
        label=""
        className={`${frame} ${className}`}
      />
    );
  }
  const file = `${imageDir}/${shot.src}`;
  return (
    <a
      href={file}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open the full-size picture: ${shotTitle(shot)}`}
      className="block"
    >
      <Image
        src={file}
        // Decorative: the heading and text next to it already say what the
        // picture shows, so a screen reader shouldn't hear it twice.
        alt=""
        width={1280}
        height={800}
        loading={eager ? "eager" : "lazy"}
        className={`${frame} ${className}`}
      />
    </a>
  );
}

// The features as cards: picture on top, heading and text under it. Three
// across where the count divides by three, otherwise two, so a row never
// ends in a hole; narrower cards also keep each picture from outweighing
// its text. One per row on a phone.
// Side by side, every card is the same size: each row takes the height of
// the tallest card, and the cards stretch to it.
export default function ToolScreenshots({
  screenshots,
  imageDir,
  media,
}: {
  screenshots: ToolScreenshot[];
  imageDir: string;
  media: "image" | "video";
}) {
  if (screenshots.length === 0) return null;

  const columns =
    screenshots.length % 3 === 0 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";

  return (
    <section aria-labelledby="features-heading">
      <div className="mx-auto max-w-[81.5rem] px-4 pb-14 sm:px-8 sm:pb-[4.5rem]">
        <h2
          id="features-heading"
          className="mb-8 font-display text-[2rem] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[2.5rem]"
        >
          What it does
        </h2>
        <div className={`grid grid-cols-1 items-stretch gap-7 md:auto-rows-fr ${columns}`}>
          {screenshots.map((shot) => (
            <article
              key={shot.src}
              className="flex min-w-0 flex-col overflow-hidden rounded-[1.125rem] border-2 border-line bg-surface"
            >
              <ToolMedia
                shot={shot}
                imageDir={imageDir}
                media={media}
                className="border-b-2"
              />
              <div className="flex flex-col gap-2 p-4 sm:p-6">
                <h3 className="font-display text-[1.375rem] font-extrabold leading-tight tracking-[-0.01em] [overflow-wrap:break-word]">
                  {shotTitle(shot)}
                </h3>
                <p className="leading-relaxed text-muted [overflow-wrap:break-word] text-pretty">
                  {shot.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
