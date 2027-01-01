import { readFileSync } from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import widths from "../image-widths.json";

// The real pixel size of a file in public/. Read while the site is built:
// these components never run in the browser.
export function publicImageSize(src: string): {
  width: number;
  height: number;
} {
  const file = path.join(process.cwd(), "public", src);
  const { width, height } = imageSize(readFileSync(file));
  return { width, height };
}

// A picture from public/images/ in several widths, so each screen downloads
// one that fits. `sizes` says how wide the picture is drawn. next/image
// can't do this here: a static export has no image optimizer behind it. The
// smaller files come from scripts/resize-images.mjs.
export default function AppImage({
  src,
  alt,
  sizes,
  eager = false,
  className,
  capWidth = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
  // Never draw the picture larger than it is; a small one would blur.
  capWidth?: boolean;
}) {
  const { width, height } = publicImageSize(src);
  const resized = src.replace(/\.\w+$/, ".webp");
  const srcSet = [
    ...widths
      .filter((w) => w < width)
      .map((w) => `/resized/${w}${resized} ${w}w`),
    `${src} ${width}w`,
  ].join(", ");

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
      style={capWidth ? { maxWidth: width } : undefined}
    />
  );
}
