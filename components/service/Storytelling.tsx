"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import type { ServiceStory } from "@/lib/services/stories";
import { EASE, useIsoLayoutEffect } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { ArrowRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

const sectionPad = "py-[clamp(88px,6rem+4vw,168px)]";

/* ───────── Overview: the statement lights up word by word as it scrolls past ───────── */
export function Overview({ label, statement, body }: ServiceStory["overview"]) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const set = (p: number) => ref.current?.style.setProperty("--p", p.toFixed(3));
  useMotionValueEvent(scrollYProgress, "change", set);
  // Sync before first paint, so the server's fully lit text doesn't flash.
  useIsoLayoutEffect(() => set(scrollYProgress.get()), [scrollYProgress]);

  const words = statement.split(" ");
  const span = words.length * 1.1;

  return (
    <section aria-labelledby="overview-title" className={cn("container-x", sectionPad)}>
      <div className="grid gap-8 lg:grid-cols-[200px_1fr] lg:gap-16">
        <p className="eyebrow lg:pt-3">{label}</p>
        <div>
          <h2 id="overview-title" ref={ref} style={{ "--p": 1 } as React.CSSProperties} className="max-w-[22ch] text-title font-medium">
            {words.map((w, i) => (
              <span key={i} style={{ opacity: `clamp(0.14, calc(var(--p) * ${span} - ${i}), 1)` }}>
                {w}
                {i < words.length - 1 && " "}
              </span>
            ))}
          </h2>
          <Reveal>
            <p className="mt-10 max-w-[56ch] text-lede text-muted">{body}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────── Problems: each pain point is struck through, then answered ───────── */
export function Problems({ title, items }: ServiceStory["problems"]) {
  return (
    <section aria-labelledby="problems-title" className={cn("container-x", "pb-[clamp(88px,6rem+4vw,168px)]")}>
      <h2 id="problems-title" className="text-title font-medium">
        {title}
      </h2>
      <ul className="mt-12 border-t border-line">
        {items.map((it, i) => (
          <motion.li
            key={it.problem}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -18% 0px" }}
            className="grid gap-4 border-b border-line py-8 md:grid-cols-[56px_minmax(0,1.1fr)_minmax(0,1fr)] md:items-baseline md:gap-10 md:py-10"
          >
            <span className="label-mono text-mute-2">{String(i + 1).padStart(2, "0")}</span>
            <p className="text-heading font-medium">
              <motion.span
                className="bg-[linear-gradient(var(--color-accent),var(--color-accent))] [background-position:0_60%] bg-no-repeat"
                variants={{
                  hidden: { backgroundSize: "0% 0.09em" },
                  show: { backgroundSize: "100% 0.09em", transition: { duration: 0.9, ease: EASE, delay: 0.25 } },
                }}
              >
                {it.problem}
              </motion.span>
            </p>
            <motion.p
              className="flex gap-3 text-lede text-ink-soft"
              variants={{
                hidden: { opacity: 0, x: -14 },
                show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE, delay: 0.6 } },
              }}
            >
              <ArrowRight size={20} className="mt-1 shrink-0 text-accent-deep" />
              {it.answer}
            </motion.p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── Process: sticky counter on the left, steps on a filling rail ───────── */
export function Process({ title, intro, steps }: ServiceStory["process"]) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.65", "end 0.65"] });
  const [step, setStep] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => setStep(Math.min(steps.length - 1, Math.floor(p * steps.length))));

  return (
    <section aria-labelledby="process-title" className={cn("container-x", sectionPad)}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">Our process</p>
          <h2 id="process-title" className="mt-4 text-title font-medium text-balance">
            {title}
          </h2>
          <p className="mt-5 max-w-[42ch] text-body text-muted">{intro}</p>
          <div aria-hidden className="mt-12 hidden items-end gap-3 lg:flex">
            <span className="relative block h-[clamp(120px,11vw,176px)] w-[2.3ch] overflow-hidden text-[clamp(120px,11vw,176px)] leading-none font-medium tracking-[-0.06em] tabular-nums">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={step}
                  className="block"
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  {String(step + 1).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="label-mono pb-5 text-mute-2">/ {String(steps.length).padStart(2, "0")}</span>
          </div>
        </div>

        <ol ref={ref} className="relative">
          <span aria-hidden className="absolute top-3 bottom-3 left-[11px] w-px bg-line" />
          <motion.span
            aria-hidden
            className="absolute top-3 bottom-3 left-[11px] w-px origin-top bg-accent"
            style={{ scaleY: scrollYProgress }}
          />
          {steps.map((s, i) => (
            <li key={s.title} className="relative pb-14 pl-14 last:pb-0">
              <span
                aria-hidden
                className={cn(
                  "absolute top-1.5 left-0 grid size-6 place-items-center rounded-full border transition-colors duration-500",
                  i <= step ? "border-accent bg-accent" : "border-line bg-white",
                )}
              >
                <span className={cn("size-1.5 rounded-full", i <= step ? "bg-white" : "bg-mute-2")} />
              </span>
              {s.when && <p className="label-mono text-accent-deep">{s.when}</p>}
              <h3 className={cn("mt-2 text-heading font-medium transition-colors duration-500", i <= step ? "text-ink" : "text-mute-2")}>
                {s.title}
              </h3>
              <p className="mt-3 max-w-[48ch] text-body text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
