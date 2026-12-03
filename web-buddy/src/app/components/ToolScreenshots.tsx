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

const frame =
  "block h-auto w-full rounded-[0.875rem] border-2 border-line bg-surface";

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

// The features, one per row: picture on one side, text on the other, so
// the text carries as much weight as the picture. On a phone the picture
// sits on top.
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

  return (
    <section aria-labelledby="features-heading">
      <div className="mx-auto max-w-[81.5rem] px-4 pb-14 sm:px-8 sm:pb-[4.5rem]">
        <h2
          id="features-heading"
          className="mb-8 font-display text-[2rem] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[2.5rem]"
        >
          What it does
        </h2>
        <div className="flex flex-col gap-6">
          {screenshots.map((shot) => (
            <article
              key={shot.src}
              className="grid min-w-0 grid-cols-1 items-center gap-x-10 gap-y-5 rounded-[1.125rem] border-2 border-line bg-surface p-4 sm:p-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
            >
              <ToolMedia shot={shot} imageDir={imageDir} media={media} />
              <div className="flex min-w-0 flex-col gap-2.5 md:pr-4">
                <h3 className="font-display text-[1.375rem] font-extrabold leading-tight tracking-[-0.01em] [overflow-wrap:break-word] sm:text-[1.625rem]">
                  {shotTitle(shot)}
                </h3>
                <p className="text-base leading-relaxed text-muted [overflow-wrap:break-word] text-pretty sm:text-[1.0625rem]">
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
