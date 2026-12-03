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

// One screenshot or clip, shown whole: the pictures come in many aspect
// ratios, so nothing is cropped to a fixed frame.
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
  return (
    <Image
      src={`${imageDir}/${shot.src}`}
      // Decorative: the heading and text next to it already say what the
      // picture shows, so a screen reader shouldn't hear it twice.
      alt=""
      width={1280}
      height={800}
      loading={eager ? "eager" : "lazy"}
      className={`${frame} ${className}`}
    />
  );
}

export function shotTitle(shot: ToolScreenshot): string {
  return shot.title ?? shot.alt;
}

export default function ToolScreenshots({
  screenshots,
  imageDir,
  media,
  children,
}: {
  screenshots: ToolScreenshot[];
  imageDir: string;
  media: "image" | "video";
  // The "Built with" card, placed as the grid's last cell.
  children: React.ReactNode;
}) {
  // An odd number of cells would leave a hole next to the last one, so the
  // closing card takes the full row instead.
  const stackSpansRow = screenshots.length % 2 === 0;

  return (
    <section aria-labelledby="features-heading">
      <div className="mx-auto max-w-[81.5rem] px-4 pb-14 sm:px-8 sm:pb-[4.5rem]">
        <h2
          id="features-heading"
          className="mb-8 font-display text-[2rem] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[2.5rem]"
        >
          What it does
        </h2>
        <div className="grid grid-cols-1 items-start gap-7 md:grid-cols-2">
          {screenshots.map((shot) => (
            <article
              key={shot.src}
              className="flex min-w-0 flex-col overflow-hidden rounded-[1.125rem] border-2 border-line bg-surface"
            >
              <ToolMedia
                shot={shot}
                imageDir={imageDir}
                media={media}
                className="rounded-none border-0 border-b-2"
              />
              <div className="flex flex-col gap-2 p-5 sm:p-6">
                <h3 className="font-display text-[1.375rem] font-extrabold leading-tight tracking-[-0.01em] [overflow-wrap:break-word] sm:text-2xl">
                  {shotTitle(shot)}
                </h3>
                <p className="leading-relaxed text-muted [overflow-wrap:break-word] text-pretty">
                  {shot.text}
                </p>
              </div>
            </article>
          ))}
          <div className={`min-w-0 ${stackSpansRow ? "md:col-span-2" : ""}`}>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
