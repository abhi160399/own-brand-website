"use client";

import { motion, useMotionValueEvent, useScroll, type MotionValue } from "motion/react";
import { useId, useRef, useState, type ReactNode } from "react";
import type { Item, Theme } from "@/lib/services/stories";
import { EASE } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { themes } from "./theme";

type Props = {
  theme: Theme;
  eyebrow: string;
  title: string;
  intro: string;
  items: (Item & { tag?: string })[];
  /** split: copy left, visual right. reverse: visual left. center: visual above, steps as tabs below. */
  layout?: "split" | "reverse" | "center";
  /** Screen heights of scroll per step. */
  pace?: number;
  visual: (step: number, progress: MotionValue<number>) => ReactNode;
};

/**
 * A tall section whose inner stage sticks to the viewport while the visitor scrolls through
 * the steps. Pure CSS sticky (no pin, so no layout shift); one scroll value drives everything.
 * With reduced motion the mapping stays and Motion drops the tweens.
 */
export function StickyStage({ theme, eyebrow, title, intro, items, layout = "split", pace = 0.75, visual }: Props) {
  const ref = useRef<HTMLElement>(null);
  const headingId = useId();
  const t = themes[theme];
  const count = items.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [step, setStep] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => setStep(Math.min(count - 1, Math.max(0, Math.floor(p * count)))));

  const steps = (
    <ol className={cn("flex", layout === "center" ? "flex-wrap justify-center gap-2" : "flex-col")} aria-label={`${title} steps`}>
      {items.map((it, i) => {
        const on = i === step;
        return layout === "center" ? (
          <li key={it.title}>
            <span
              className={cn(
                "inline-flex h-9 items-center rounded-pill px-4 text-small font-medium transition-colors duration-300",
                on ? (t.dark ? "bg-white text-ink" : "bg-ink text-white") : t.chip,
              )}
            >
              {it.tag ?? it.title}
            </span>
          </li>
        ) : (
          <li key={it.title} className={cn("border-t py-4 transition-opacity duration-500", t.line, on ? "opacity-100" : "opacity-35")}>
            <div className="flex items-baseline gap-4">
              <span className={cn("label-mono w-24 shrink-0", on ? t.accent : t.muted)}>{it.tag}</span>
              <div>
                <h3 className="text-subheading font-medium">{it.title}</h3>
                <motion.p
                  initial={false}
                  animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className={cn("overflow-hidden text-body", t.muted)}
                >
                  <span className="block pt-2">{it.body}</span>
                </motion.p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );

  const current = items[step];

  return (
    <section
      ref={ref}
      aria-labelledby={headingId}
      className={cn("relative mx-2 overflow-clip rounded-slab md:mx-3", t.slab)}
      style={{ height: `calc(100svh + ${count * pace * 100}svh)` }}
    >
      <div className="sticky top-0 flex h-svh min-h-[600px] flex-col pt-24 pb-6 md:pt-28 md:pb-10">
        <div
          className={cn(
            "container-x grid min-h-0 flex-1 gap-6",
            layout === "center"
              ? "grid-rows-[auto_minmax(0,1fr)_auto] text-center"
              : cn(
                  "grid-rows-[auto_minmax(0,1fr)_auto] lg:grid-rows-1 lg:items-center lg:gap-16",
                  layout === "reverse"
                    ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
                    : "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]",
                ),
          )}
        >
          <div className={cn(layout === "reverse" && "lg:order-2", layout === "center" && "mx-auto max-w-[720px]")}>
            <p className={cn("eyebrow", t.dark && "text-accent-2", theme === "accent" && "text-ink")}>{eyebrow}</p>
            <h2 id={headingId} className="mt-4 text-title font-medium text-balance">
              {title}
            </h2>
            <p className={cn("mt-4 hidden max-w-[46ch] text-body md:block", t.muted, layout === "center" && "mx-auto")}>{intro}</p>
            {layout !== "center" && <div className="mt-8 hidden lg:block">{steps}</div>}
          </div>

          <div className={cn("relative min-h-0 lg:h-full lg:self-stretch", layout === "reverse" && "lg:order-1")}>
            {visual(step, scrollYProgress)}
          </div>

          {/* Small screens (and the centred layout): only the active step's copy. */}
          <div className={cn(layout === "center" ? "" : "lg:hidden")}>
            {layout === "center" && (
              <div aria-hidden className="mb-4">
                {steps}
              </div>
            )}
            <div
              aria-live={layout === "center" ? undefined : "polite"}
              aria-hidden={layout === "center" || undefined}
              className={cn("max-w-[560px]", layout === "center" ? "mx-auto" : "text-left")}
            >
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <p className={cn("label-mono", t.accent, theme === "accent" && "text-ink")}>
                  {String(step + 1).padStart(2, "0")} / {String(count).padStart(2, "0")} · {current.tag}
                </p>
                <h3 className="mt-2 text-subheading font-medium">{current.title}</h3>
                <p className={cn("mt-1 text-small", t.muted)}>{current.body}</p>
              </motion.div>
            </div>
          </div>
        </div>
        {/* The centred layout shows one step at a time, so give assistive tech (and crawlers) the full list. */}
        {layout === "center" && (
          <ol className="sr-only">
            {items.map((it) => (
              <li key={it.title}>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </li>
            ))}
          </ol>
        )}
        {/* Progress rail */}
        <div aria-hidden className="container-x mt-4">
          <div className={cn("h-px w-full", t.dark ? "bg-white/15" : "bg-ink/15")}>
            <motion.div className={cn("h-px origin-left", t.dark ? "bg-accent-2" : "bg-ink")} style={{ scaleX: scrollYProgress }} />
          </div>
        </div>
      </div>
    </section>
  );
}
