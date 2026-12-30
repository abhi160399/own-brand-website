"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useRef } from "react";
import { brand, hero } from "@/lib/content";
import { EASE, gsap, ScrollTrigger, useIsoLayoutEffect } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";
import { Showreel } from "@/components/ui/Showreel";

// Tile shapes per column, and how far each column travels (× stage height) before the pin.
// The centre tile is 16:9, the brand film's own shape, so the reel starts uncropped.
const ASPECTS = [
  ["aspect-[4/5]", "aspect-square", "aspect-[4/5]", "aspect-square"],
  ["aspect-square", "aspect-video", "aspect-[4/5]", "aspect-square"],
  ["aspect-[16/11]", "aspect-[4/5]", "aspect-square", "aspect-[4/5]"],
];
const SHIFTS = [-0.24, -0.1, -0.36];
const COL_OFFSET = ["mt-28", "mt-0", "-mt-12"];

const lineReveal = (i: number) => ({
  initial: { y: "115%" },
  animate: { y: "0%" },
  transition: { duration: 1, ease: EASE, delay: 0.15 + i * 0.09 },
});

export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tileRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const reelInnerRef = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const stage = stageRef.current!;
      const frame = frameRef.current!;
      const tile = tileRef.current!;
      const reel = reelRef.current!;
      const cols = colRefs.current as HTMLDivElement[];

      const inner = reelInnerRef.current!;

      // Layout box of the centre tile, ignoring the column's current parallax offset.
      const tileBox = () => {
        const f = frame.getBoundingClientRect();
        const t = tile.getBoundingClientRect();
        const offset = gsap.getProperty(cols[1], "y") as number;
        return { top: t.top - f.top - offset, left: t.left - f.left, width: t.width, height: t.height };
      };
      const drift = () => SHIFTS[1] * frame.clientHeight;

      // The reel is always laid out at full-frame size and never changes its layout box.
      // GSAP tweens this proxy (the rectangle the reel should appear as) and apply() turns
      // it into transforms: CLS ignores transforms, but counted the old width/height tween
      // together with the x/y it ran alongside (CLS 0.34; 0.92 with top/left before that).
      const box = { x: 0, y: 0, w: 1, h: 1, r: 20 };
      const apply = () => {
        const fw = frame.clientWidth;
        const fh = frame.clientHeight;
        const sx = box.w / fw;
        const sy = box.h / fh;
        const s = Math.max(sx, sy);
        reel.style.transform = `translate3d(${box.x}px, ${box.y}px, 0) scale(${sx}, ${sy})`;
        // Radii and shadows are drawn before the scale, so pre-divide them to keep them round.
        reel.style.borderRadius = `${box.r / sx}px / ${box.r / sy}px`;
        reel.style.boxShadow = `0 0 0 ${2 / s}px rgb(251 75 0 / 0.6), 0 ${20 / s}px ${80 / s}px rgb(251 75 0 / 0.3)`;
        // Undo the stretch on the film itself, leaving a uniform scale that covers the box.
        inner.style.transform = `scale(${s / sx}, ${s / sy})`;
      };

      // 1. Parallax: columns drift at different speeds as the stage scrolls up to the top.
      // The reel rides along with the centre column so it stays glued to its tile.
      const parallax = { trigger: stage, start: "top bottom", end: "top top", scrub: true, invalidateOnRefresh: true };
      cols.forEach((col, i) =>
        gsap.fromTo(col, { y: 0 }, { y: () => SHIFTS[i] * frame.clientHeight, ease: "none", scrollTrigger: parallax }),
      );
      gsap.fromTo(
        box,
        { x: () => tileBox().left, y: () => tileBox().top },
        { x: () => tileBox().left, y: () => tileBox().top + drift(), ease: "none", scrollTrigger: parallax, onUpdate: apply },
      );

      // 2. Hold the frame, then grow the centre tile into a full-width showreel.
      gsap
        .timeline({
          // The frame is held in place by CSS position: sticky (see the JSX), not a ScrollTrigger
          // pin: a pin flips the stage to position: fixed, which Chrome scored as layout shift.
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
          onUpdate: apply,
        })
        .fromTo(
          box,
          { w: () => tileBox().width, h: () => tileBox().height, r: 20 },
          { w: () => frame.clientWidth, h: () => frame.clientHeight, r: 40, ease: "power2.inOut", duration: 1 },
          0,
        )
        .fromTo(
          box,
          { x: () => tileBox().left, y: () => tileBox().top + drift() },
          { x: 0, y: 0, ease: "power2.inOut", duration: 1, immediateRender: false },
          0,
        )
        .to(cols[0], { xPercent: -25, autoAlpha: 0, ease: "power1.in", duration: 0.7 }, 0)
        .to(cols[2], { xPercent: 25, autoAlpha: 0, ease: "power1.in", duration: 0.7 }, 0)
        .to({}, { duration: 0.2 });

      apply();
      gsap.set(reel, { autoAlpha: 1 });
      // Re-apply after every refresh: a resize changes the frame size even when no tween moves.
      ScrollTrigger.addEventListener("refresh", apply);

      return () => {
        ScrollTrigger.removeEventListener("refresh", apply);
        for (const prop of ["transform", "borderRadius", "boxShadow"] as const) reel.style[prop] = "";
        inner.style.transform = "";
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="top" aria-label="Introduction" className="relative pt-32 md:pt-40">
      <div className="container-x flex flex-col items-center text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
          <Pill pulse>{hero.badge}</Pill>
        </motion.div>

        <h1 className="mt-7 max-w-[15ch] text-display font-medium md:max-w-[17ch]">
          <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
            <motion.span className="block" {...lineReveal(0)}>
              {hero.titleDark}{" "}
              <span className="bg-gradient-to-r from-accent-deep to-accent bg-clip-text pr-[0.06em] text-transparent">
                {hero.titleAccent}
              </span>
            </motion.span>{" "}
          </span>
          <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
            <motion.span className="block text-mute-2" {...lineReveal(1)}>
              {hero.titleMuted}
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
          className="mt-6 max-w-[620px] text-lede text-balance text-muted"
        >
          {hero.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
          className="mt-9 flex flex-wrap justify-center gap-3"
        >
          <Button href={brand.ctaHref} magnetic>
            {brand.cta}
          </Button>
          <Button href={hero.secondaryCta.href} variant="secondary" icon={false}>
            {hero.secondaryCta.label}
          </Button>
        </motion.div>
      </div>

      {/* Desktop: parallax masonry → showreel */}
      {/* The stage is one screen tall plus 120% of scroll room; the sticky child holds the collage still while the reel grows. */}
      <div
        ref={stageRef}
        className="relative mt-16 hidden md:block md:motion-reduce:hidden"
        style={{ height: "calc(max(100svh, 620px) + 120svh)" }}
      >
        <div className="sticky top-0 h-svh min-h-[620px]">
          <div ref={frameRef} className="absolute inset-4">
            <div className="mask-fade-y absolute inset-0 overflow-hidden">
              {/* Wider centre column gives the reel tile room to lead the collage. */}
              <div className="mx-auto grid h-full max-w-[1248px] grid-cols-[1fr_1.7fr_1fr] gap-4 px-6">
                {hero.columns.map((col, c) => (
                  <div
                    key={c}
                    ref={(el) => {
                      colRefs.current[c] = el;
                    }}
                    className={cn("flex flex-col gap-4 will-change-transform", COL_OFFSET[c])}
                  >
                    {col.map((src, t) => {
                      const isCentre = c === 1 && t === 1;
                      return (
                        <div
                          key={t}
                          ref={isCentre ? tileRef : undefined}
                          className={cn("relative overflow-hidden rounded-[20px] bg-surface", ASPECTS[c][t])}
                        >
                          {/* The centre tile only sizes the reel, which always covers it, so it loads no image. */}
                          {!isCentre && <Image src={src} alt="" fill sizes="(min-width: 1280px) 400px, 33vw" className="object-cover" />}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Full-frame box shrunk onto the centre tile with transforms; see apply() above. */}
            <div ref={reelRef} className="invisible absolute inset-0 z-10 origin-top-left overflow-hidden bg-night will-change-transform">
              <div ref={reelInnerRef} className="absolute inset-0 will-change-transform">
                <Showreel {...hero.showreel} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & reduced motion: a plain showreel card */}
      <div className="container-x mt-12 md:hidden md:motion-reduce:block">
        {/* 16:9 to match the film, so its edge labels aren't cropped */}
        <div className="relative aspect-video overflow-hidden rounded-card bg-night shadow-glow ring-2 ring-accent/60 md:rounded-slab">
          <Showreel {...hero.showreel} />
        </div>
      </div>
    </section>
  );
}
