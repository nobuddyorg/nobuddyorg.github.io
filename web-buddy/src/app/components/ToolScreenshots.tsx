import AnimatedClip from "./AnimatedClip";
import AppImage, { publicImageSize } from "./AppImage";

export interface ToolScreenshot {
  src: string;
  // Describes the picture. Also used as the heading when `title` is unset.
  alt: string;
  // Short heading for the feature, where `alt` is a full sentence.
  title?: string;
  text: string;
}

function shotTitle(shot: ToolScreenshot): string {
  return shot.title ?? shot.alt;
}

// One screenshot or clip, shown whole: the pictures come in many aspect
// ratios, so nothing is cropped to a fixed frame. A still picture links to
// its full-size file, because a screenshot scaled down to fit the column is
// often too small to read.
function ToolMedia({
  shot,
  imageDir,
  media,
  eager,
}: {
  shot: ToolScreenshot;
  imageDir: string;
  media: "image" | "video";
  eager: boolean;
}) {
  if (media === "video") {
    const poster = `${imageDir}/${shot.src}-poster.jpg`;
    return (
      <AnimatedClip
        src={`${imageDir}/${shot.src}.mp4`}
        poster={poster}
        label=""
        {...publicImageSize(poster)}
        className="app-shot h-auto w-full"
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
      <AppImage
        src={file}
        // Decorative: the heading and text under it already say what the
        // picture shows, so a screen reader shouldn't hear it twice.
        alt=""
        sizes="(min-width: 832px) 762px, 94vw"
        eager={eager}
        capWidth
        className="app-shot h-auto w-full"
      />
    </a>
  );
}

// Every picture of a tool, one under the other, each with its heading and
// its text.
export default function ToolScreenshots({
  screenshots,
  imageDir,
  media,
}: {
  screenshots: ToolScreenshot[];
  imageDir: string;
  media: "image" | "video";
}) {
  return (
    <div className="flex flex-col gap-10">
      {screenshots.map((shot, i) => (
        <article key={shot.src} className="min-w-0 pr-1.5">
          <ToolMedia
            shot={shot}
            imageDir={imageDir}
            media={media}
            eager={i === 0}
          />
          <h3 className="mb-1.5 mt-5 font-display text-xl font-bold leading-snug [overflow-wrap:break-word]">
            {shotTitle(shot)}
          </h3>
          <p className="leading-relaxed text-muted [overflow-wrap:break-word] text-pretty">
            {shot.text}
          </p>
        </article>
      ))}
    </div>
  );
}
