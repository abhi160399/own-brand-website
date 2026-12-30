"use client";

import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useState } from "react";
import { EASE } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { PostArt } from "./Art";

/* ───────── Hero: a fanned deck of post designs that opens towards the cursor ───────── */
const DECK = [
  { v: 3, text: "Live 6 pm" },
  { v: 2, text: "Weekend menu" },
  { v: 0, text: "New in." },
  { v: 5, text: "Shop the look" },
  { v: 1, text: "Open today" },
];

function DeckCard({ i, spread, tilt }: { i: number; spread: MotionValue<number>; tilt: MotionValue<number> }) {
  const offset = i - 2;
  const rotate = useTransform([spread, tilt] as MotionValue<number>[], ([s, t]: number[]) => offset * 8 * s + t * 6);
  const x = useTransform(spread, (s) => `${offset * 34 * s}%`);
  const y = useTransform(spread, (s) => `${Math.abs(offset) * 7 * s}%`);
  const card = DECK[i];
  return (
    <motion.div
      style={{ rotate, x, y, zIndex: 10 - Math.abs(offset) }}
      className="absolute top-1/2 left-1/2 -mt-[31%] -ml-[22%] w-[44%] origin-bottom"
    >
      <PostArt v={card.v} text={card.text} className="aspect-[4/5] rounded-[18px] shadow-float ring-1 ring-ink/10" />
    </motion.div>
  );
}

export function PostDeck() {
  const spread = useMotionValue(0);
  const target = useMotionValue(0);
  const tilt = useSpring(target, { stiffness: 90, damping: 18 });

  useEffect(() => {
    const controls = animate(spread, 1, { duration: 1.3, ease: EASE, delay: 0.35 });
    return () => controls.stop();
  }, [spread]);

  return (
    <div
      aria-hidden
      className="absolute inset-0"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        target.set(((e.clientX - r.left) / r.width) * 2 - 1);
        animate(spread, 1.18, { duration: 0.6, ease: EASE });
      }}
      onPointerLeave={() => {
        target.set(0);
        animate(spread, 1, { duration: 0.8, ease: EASE });
      }}
    >
      {DECK.map((_, i) => (
        <DeckCard key={i} i={i} spread={spread} tilt={tilt} />
      ))}
    </div>
  );
}

/* ───────── Signature: one artboard, reshaped for every format ───────── */
const FORMATS = [
  { clip: "inset(10% 0% 10% 0% round 26px)", edge: "13%", label: "1080 × 1080" },
  { clip: "inset(0% 0% 0% 0% round 26px)", edge: "4%", label: "1080 × 1350 · up to 6 slides" },
  { clip: "inset(0% 14.8% 0% 14.8% round 26px)", edge: "4%", label: "1080 × 1920" },
  { clip: "inset(10% 0% 10% 0% round 26px)", edge: "13%", label: "Up to 15 seconds" },
  { clip: "inset(0% 0% 0% 0% round 26px)", edge: "4%", label: "1080 × 1350" },
];
const SLIDES = ["Weekend menu", "Fresh, every Saturday", "Book a table"];

export function FormatMorph({ step }: { step: number }) {
  const f = FORMATS[step] ?? FORMATS[0];
  const [slide, setSlide] = useState(0);
  const reduce = useReducedMotion();

  // The carousel pages through its slides only while it is the active format, and not at all
  // for reduced motion (it then rests on the first slide).
  useEffect(() => {
    if (step !== 1) return;
    setSlide(0);
    if (reduce) return;
    const id = window.setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 1600);
    return () => window.clearInterval(id);
  }, [step, reduce]);

  const festive = step === 4;

  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center">
      <div className="relative aspect-[4/5] h-full max-h-[560px]">
        {/* Safe-area guides, the way a designer's artboard looks */}
        <div className="absolute inset-0 rounded-[26px] border border-dashed border-ink/25" />
        <motion.div
          initial={false}
          animate={{ clipPath: f.clip }}
          transition={{ duration: 0.9, ease: EASE }}
          className={cn("absolute inset-0 overflow-hidden transition-colors duration-700", festive ? "bg-accent-tint" : "bg-ink")}
        >
          {/* Shared idea: headline, sun, brand mark. Positioned from the centre so every crop keeps it. */}
          <motion.span
            initial={false}
            animate={step === 3 ? { scale: [1, 1.12, 1], y: ["0%", "-8%", "0%"] } : { scale: 1, y: "0%" }}
            transition={step === 3 ? { duration: 2.4, repeat: Infinity, ease: "easeInOut" } : { duration: 0.6 }}
            className="absolute top-[19%] left-1/2 aspect-square w-[24%] -translate-x-1/2 rounded-full bg-accent"
          />
          {festive &&
            [
              [18, 20],
              [78, 16],
              [70, 38],
              [24, 44],
            ].map(([l, t], i) => (
              <motion.span
                key={i}
                initial={{ scale: 0, rotate: 0 }}
                animate={{ scale: 1, rotate: 45 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.2 + i * 0.08 }}
                style={{ left: `${l}%`, top: `${t}%` }}
                className="absolute size-3 bg-accent-deep"
              />
            ))}

          <div className={cn("absolute inset-x-[18%] top-[47%] text-center", festive ? "text-ink" : "text-white")}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={festive ? "festive" : step === 1 ? `s${slide}` : "main"}
                initial={{ opacity: 0, x: step === 1 ? 30 : 0, y: step === 1 ? 0 : 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: step === 1 ? -30 : 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="text-[clamp(18px,1.9vw,30px)] leading-[0.98] font-medium tracking-[-0.045em]"
              >
                {festive ? "Festive offers, all week." : step === 1 ? SLIDES[slide] : "Weekend menu, now on."}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={false}
            animate={{ bottom: f.edge }}
            transition={{ duration: 0.9, ease: EASE }}
            className={cn("label-mono absolute inset-x-0 text-center", festive ? "text-ink/70" : "text-white/55")}
          >
            {f.label}
          </motion.p>
          {step === 1 && (
            <div className="absolute inset-x-0 top-[80%] flex justify-center gap-1.5">
              {SLIDES.map((_, i) => (
                <span
                  key={i}
                  className={cn("h-1.5 rounded-full transition-all duration-500", i === slide ? "w-5 bg-white" : "w-1.5 bg-white/40")}
                />
              ))}
            </div>
          )}
          {step === 3 && (
            <motion.span
              className="absolute inset-x-[30%] top-[76%] h-1 origin-left rounded-full bg-accent"
              animate={{ scaleX: [0, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}
