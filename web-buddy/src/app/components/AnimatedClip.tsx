"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../utils";

interface AnimatedClipProps {
  src: string;
  poster: string;
  label: string;
  // The clip's own size, so its place on the page is kept while it loads.
  width: number;
  height: number;
  className?: string;
}

/**
 * Renders a looping screen-recording clip as compressed video instead of an
 * animated image. Playback starts only once the clip scrolls into view and
 * pauses again when it leaves, and is skipped entirely under
 * prefers-reduced-motion (the poster frame is shown instead).
 */
export default function AnimatedClip({
  src,
  poster,
  label,
  width,
  height,
  className,
}: AnimatedClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion()) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-label={label}
      width={width}
      height={height}
      className={className}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
