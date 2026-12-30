"use client";

import { AnimatePresence, motion, useTransform, type MotionValue } from "motion/react";
import { useEffect, useState } from "react";
import { EASE } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { Check, MapPin } from "@/components/ui/Icons";

/* ───────── Hero: a search is typed, and your listing climbs to the top ───────── */
const QUERY = "physiotherapist near me";
const ROWS = ["a", "b", "c", "d", "e", "you"] as const;

export function SearchClimb() {
  const [typed, setTyped] = useState(0);
  const [climbed, setClimbed] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(QUERY.length);
      setClimbed(true);
      return;
    }
    let i = 0;
    const start = window.setTimeout(function tick() {
      i += 1;
      setTyped(i);
      if (i < QUERY.length) window.setTimeout(tick, 45);
      else window.setTimeout(() => setClimbed(true), 700);
    }, 700);
    return () => window.clearTimeout(start);
  }, []);

  const slot = (id: (typeof ROWS)[number], i: number) => (id === "you" ? (climbed ? 0 : 5) : climbed ? i + 1 : i);

  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center">
      <div className="relative w-full max-w-[560px]">
        <div className="rounded-[24px] bg-white p-4 text-ink shadow-glow sm:p-6">
          <div className="flex items-center gap-3 rounded-pill bg-surface px-4 py-3 text-[14px]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span>
              {QUERY.slice(0, typed)}
              <span className="ml-px inline-block h-4 w-px translate-y-0.5 animate-pulse bg-ink" />
            </span>
          </div>
          <div className="relative mt-4 h-[330px] sm:h-[360px]">
            {ROWS.map((id, i) => {
              const you = id === "you";
              return (
                <motion.div
                  key={id}
                  initial={false}
                  animate={{ y: slot(id, i) * 60, opacity: typed === QUERY.length || !you ? 1 : 0 }}
                  transition={{ duration: 1, ease: EASE }}
                  className={cn(
                    "absolute inset-x-0 top-0 flex h-[52px] items-center gap-3 rounded-2xl px-3",
                    you ? "z-10 bg-accent-tint ring-1 ring-accent/40" : "bg-white",
                  )}
                >
                  <span className={cn("grid size-8 shrink-0 place-items-center rounded-full", you ? "bg-accent text-white" : "bg-surface")}>
                    {you && <MapPin size={15} />}
                  </span>
                  {you ? (
                    <span className="min-w-0 text-[13px] leading-tight">
                      <span className="block truncate font-medium">Your clinic · Bengaluru</span>
                      <span className="text-muted">yourbrand.in · Open now</span>
                    </span>
                  ) : (
                    <span className="flex-1">
                      <span className="block h-2 w-[60%] rounded-full bg-ink/12" style={{ width: `${70 - i * 6}%` }} />
                      <span className="mt-2 block h-1.5 w-[40%] rounded-full bg-ink/8" />
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        <AnimatePresence>
          {climbed && (
            <motion.span
              initial={{ opacity: 0, y: 14, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: EASE, delay: 1 }}
              className="absolute -right-2 -bottom-5 flex items-center gap-2 rounded-pill bg-accent px-4 py-2.5 text-[13px] font-medium text-ink shadow-float sm:-right-6"
            >
              <span className="grid size-5 place-items-center rounded-full bg-ink text-white">
                <Check size={12} strokeWidth={2.8} />
              </span>
              Call button tap · tracked
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ───────── Signature: one customer's path, drawn and logged as you scroll ───────── */
const NODES = [
  { x: 80, y: 60, label: "Found", sub: "Google search" },
  { x: 300, y: 165, label: "Clicked", sub: "Ad or listing" },
  { x: 90, y: 270, label: "Remembered", sub: "Retargeting" },
  { x: 300, y: 375, label: "Counted", sub: "Lead recorded" },
];
const LOG = [
  ["search", "“physiotherapist near me”"],
  ["click", "Google Ads · clinic campaign"],
  ["view", "Instagram · retargeting ad"],
  ["submit", "Booking form → lead recorded ✓"],
];

export function TrackedPath({ step, progress }: { step: number; progress: MotionValue<number> }) {
  const length = useTransform(progress, [0.02, 0.92], [0, 1]);
  const d = "M80 60 C 220 60, 300 90, 300 165 S 90 200, 90 270 S 300 300, 300 375";

  return (
    <div aria-hidden className="absolute inset-0 grid grid-rows-[minmax(0,1fr)_auto] gap-4 lg:gap-6">
      <svg viewBox="0 0 400 430" className="mx-auto h-full max-h-[520px] w-auto overflow-visible">
        <path d={d} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="2" strokeDasharray="4 6" />
        <motion.path d={d} fill="none" stroke="#ff8a4c" strokeWidth="2.5" strokeLinecap="round" style={{ pathLength: length }} />
        {NODES.map((n, i) => {
          const on = step >= i;
          const right = n.x > 200;
          return (
            <g key={n.label}>
              <motion.circle
                cx={n.x}
                cy={n.y}
                initial={false}
                animate={{ r: on ? 13 : 8, fill: on ? "#fb4b00" : "#1a1a20" }}
                stroke={on ? "#ff8a4c" : "rgb(255 255 255 / 0.3)"}
                strokeWidth="2"
                transition={{ duration: 0.5, ease: EASE }}
              />
              <text
                x={right ? n.x - 26 : n.x + 26}
                y={n.y - 2}
                textAnchor={right ? "end" : "start"}
                className="fill-white text-[17px] font-medium"
                style={{ opacity: on ? 1 : 0.4, transition: "opacity .5s" }}
              >
                {n.label}
              </text>
              <text
                x={right ? n.x - 26 : n.x + 26}
                y={n.y + 18}
                textAnchor={right ? "end" : "start"}
                className="fill-white/55 text-[12px]"
                style={{ opacity: on ? 1 : 0.4, transition: "opacity .5s" }}
              >
                {n.sub}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mx-auto w-full max-w-[440px] rounded-[18px] bg-white/[0.06] p-4 font-mono text-[11.5px] ring-1 ring-white/10 max-sm:hidden">
        <p className="mb-2 text-white/40">conversion log · example</p>
        {LOG.map(([event, detail], i) => (
          <motion.p
            key={event}
            initial={false}
            animate={{ opacity: step >= i ? 1 : 0.15, x: step >= i ? 0 : -6 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="flex gap-3 py-0.5"
          >
            <span className={cn("w-14 shrink-0", i === 3 ? "text-accent-2" : "text-white/50")}>{event}</span>
            <span className="truncate text-white/85">{detail}</span>
          </motion.p>
        ))}
      </div>
    </div>
  );
}
