"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

type Props = {
  src: string | null;
  poster: string;
  /** Accessible name only; nothing is drawn over the film. */
  label: string;
  className?: string;
  priority?: boolean;
};

/**
 * Muted looping reel. It starts once the visitor begins scrolling, plays only while on
 * screen, and pauses when scrolled away. With reduced motion it never autoplays and shows
 * native controls instead. Falls back to the poster when no src is set.
 */
export function Showreel({ src, poster, label, className, priority }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }

    let scrolled = window.scrollY > 0; // a reload part-way down the page counts as scrolling
    let visible = false;
    const sync = () => (scrolled && visible ? video.play().catch(() => {}) : video.pause());

    const onScroll = () => {
      scrolled = true;
      sync();
      window.removeEventListener("scroll", onScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.25 },
    );
    io.observe(video);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!src) {
    return <Image src={poster} alt={label} fill priority={priority} sizes="100vw" className={cn("object-cover", className)} />;
  }

  return (
    <video
      ref={ref}
      className={cn("absolute inset-0 size-full object-cover", className)}
      src={src}
      poster={poster}
      // "none": the poster covers the first frame, and the film (4.8 MB) only downloads once it plays.
      preload="none"
      muted
      loop
      playsInline
      aria-label={label}
    />
  );
}
