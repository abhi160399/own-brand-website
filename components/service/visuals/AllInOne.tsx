"use client";

import { animate, motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { useEffect, useState } from "react";
import { EASE } from "@/lib/gsap";
import { inr } from "@/lib/format";
import { cn } from "@/lib/cn";

const CHANNELS = ["Social", "SEO", "Ads", "Website"] as const;

/* ───────── Hero: four channels pulled into one team ───────── */
export function Converge() {
  const pos = [
    { x: 70, y: 80 },
    { x: 330, y: 70 },
    { x: 60, y: 300 },
    { x: 340, y: 310 },
  ];
  const from = [
    { x: -40, y: -30 },
    { x: 440, y: -40 },
    { x: -50, y: 420 },
    { x: 450, y: 430 },
  ];
  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center">
      <svg viewBox="0 0 400 390" className="size-full max-h-[560px] overflow-visible">
        {pos.map((p, i) => (
          <motion.line
            key={i}
            x1={p.x}
            y1={p.y}
            x2="200"
            y2="195"
            stroke="#ff8a4c"
            strokeWidth="1.5"
            strokeDasharray="3 6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1 + i * 0.1 }}
          />
        ))}
        <motion.circle
          cx="200"
          cy="195"
          fill="none"
          stroke="#fb4b00"
          strokeWidth="1.5"
          initial={{ r: 60, opacity: 0.8 }}
          animate={{ r: 130, opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeOut", delay: 1.7 }}
        />
        <motion.g
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.4 }}
          style={{ originX: "200px", originY: "195px" }}
        >
          <circle cx="200" cy="195" r="64" fill="#fb4b00" />
          <text x="200" y="190" textAnchor="middle" className="fill-ink text-[19px] font-medium">
            One team
          </text>
          <text x="200" y="212" textAnchor="middle" className="fill-ink/75 text-[12px]">
            one report
          </text>
        </motion.g>
        {pos.map((p, i) => (
          <motion.g
            key={CHANNELS[i]}
            initial={{ x: from[i].x - p.x, y: from[i].y - p.y, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.2 + i * 0.12 }}
          >
            <rect x={p.x - 52} y={p.y - 22} width="104" height="44" rx="22" fill="#ffffff" />
            <text x={p.x} y={p.y + 5} textAnchor="middle" className="fill-ink text-[15px] font-medium">
              {CHANNELS[i]}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

/* ───────── Signature: four separate vendors slide together into one team ───────── */
const VENDORS = [
  { who: "Social media agency", corner: { x: -1, y: -1 } },
  { who: "SEO freelancer", corner: { x: 1, y: -1 } },
  { who: "Ads consultant", corner: { x: -1, y: 1 } },
  { who: "Web developer", corner: { x: 1, y: 1 } },
];

/* Opacity is mapped with a function, not a range: Motion hands range-mapped scroll opacity
   to a native scroll timeline, which tracks the page rather than this section. */
const ramp = (a: number, b: number, from: number, to: number) => (v: number) =>
  from + (to - from) * Math.min(1, Math.max(0, (v - a) / (b - a)));

function Vendor({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const v = VENDORS[i];
  const x = useTransform(progress, [0.05, 0.62], [`${v.corner.x * 58}%`, "0%"]);
  const y = useTransform(progress, [0.05, 0.62], [`${v.corner.y * 62}%`, "0%"]);
  const opacity = useTransform(progress, ramp(0.5, 0.66, 1, 0));
  const scale = useTransform(progress, [0.05, 0.62], [1, 0.7]);
  return (
    <motion.div style={{ x, y, opacity, scale }} className="absolute top-1/2 left-1/2 -mt-[52px] -ml-[min(23%,130px)] w-[min(46%,260px)]">
      <div className="rounded-[20px] bg-white/[0.07] p-4 ring-1 ring-white/12 backdrop-blur-sm">
        <p className="text-[14px] font-medium text-white">{v.who}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["Own invoice", "Own report"].map((c) => (
            <span key={c} className="rounded-pill bg-white/10 px-2.5 py-1 text-[11px] text-white/70">
              {c}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function VendorMerge({ step, progress }: { step: number; progress: MotionValue<number> }) {
  const tangle = useTransform(progress, ramp(0.05, 0.45, 1, 0));
  const teamOpacity = useTransform(progress, ramp(0.55, 0.7, 0, 1));
  const teamScale = useTransform(progress, [0.55, 0.75], [0.85, 1]);

  return (
    <div aria-hidden className="absolute inset-0">
      {/* Crossed wires between vendors who don't talk to each other */}
      <motion.svg style={{ opacity: tangle }} viewBox="0 0 400 300" preserveAspectRatio="none" className="absolute inset-[12%] size-auto">
        <path
          d="M40 40 C 200 120, 160 200, 360 260 M360 40 C 180 90, 260 220, 40 260 M40 40 C 120 200, 300 60, 360 260"
          fill="none"
          stroke="rgb(255 255 255 / 0.18)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
      </motion.svg>
      {VENDORS.map((_, i) => (
        <Vendor key={i} i={i} progress={progress} />
      ))}
      <motion.div
        style={{ opacity: teamOpacity, scale: teamScale }}
        className="absolute top-1/2 left-1/2 w-[min(88%,420px)] -translate-x-1/2 -translate-y-1/2 rounded-[26px] bg-accent p-6 text-ink shadow-glow"
      >
        <p className="label-mono">ITBIZone all-in-one</p>
        <p className="mt-2 text-[clamp(24px,2.4vw,34px)] leading-none font-medium tracking-[-0.04em]">One team, one plan.</p>
        <ul className="mt-5 grid grid-cols-2 gap-2">
          {CHANNELS.map((c, i) => (
            <li
              key={c}
              className={cn(
                "rounded-pill px-3 py-2 text-center text-[13px] font-medium transition-colors duration-500",
                step === i ? "bg-ink text-white" : "bg-white/35",
              )}
            >
              {c}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[13px] text-ink/80">1 monthly fee · 1 report · 1 point of contact</p>
      </motion.div>
    </div>
  );
}

/* ───────── Savings: real numbers from the pricing card ───────── */
type Tier = { name: string; price: number; saves: number };

function Rupees({ value }: { value: number }) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => inr(Math.round(v / 100) * 100));
  useEffect(() => {
    const c = animate(mv, value, { duration: 0.8, ease: EASE });
    return () => c.stop();
  }, [mv, value]);
  return <motion.span>{text}</motion.span>;
}

export function Savings({ tiers }: { tiers: Tier[] }) {
  const [i, setI] = useState(1);
  const t = tiers[i];
  const separate = t.price + t.saves;
  const max = Math.max(...tiers.map((x) => x.price + x.saves));

  return (
    <section aria-labelledby="savings-title" className="container-x py-[clamp(88px,6rem+4vw,168px)]">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:gap-20">
        <div>
          <p className="eyebrow">What it costs</p>
          <h2 id="savings-title" className="mt-4 text-title font-medium">
            Less than the parts.
          </h2>
          <p className="mt-5 max-w-[42ch] text-body text-muted">
            Each package costs less than buying the same services separately. Pick a size to compare. Prices exclude 18% GST.
          </p>
          <div role="tablist" aria-label="All-in-one packages" className="mt-8 inline-flex rounded-pill bg-surface p-1.5">
            {tiers.map((tier, j) => (
              <button
                key={tier.name}
                type="button"
                role="tab"
                aria-selected={j === i}
                aria-controls="savings-panel"
                onClick={() => setI(j)}
                className={cn(
                  "relative rounded-pill px-5 py-2.5 text-small font-medium transition-colors",
                  j === i ? "text-white" : "text-ink",
                )}
              >
                {j === i && (
                  <motion.span
                    layoutId="savings-pill"
                    className="absolute inset-0 rounded-pill bg-ink"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{tier.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div id="savings-panel" role="tabpanel" aria-label={`${t.name} package`} className="rounded-[32px] bg-night p-7 text-white md:p-10">
          {[
            { label: "Same services bought separately", value: separate, tone: "bg-white/25" },
            { label: `All-in-one ${t.name}`, value: t.price, tone: "bg-accent" },
          ].map((row) => (
            <div key={row.label} className="mb-7">
              <div className="flex items-baseline justify-between gap-4 text-small">
                <span className="text-night-muted">{row.label}</span>
                <span className="font-medium tabular-nums">
                  <Rupees value={row.value} /> a month
                </span>
              </div>
              <div className="mt-3 h-3 rounded-full bg-white/8">
                <motion.div
                  className={cn("h-full origin-left rounded-full", row.tone)}
                  initial={false}
                  animate={{ scaleX: row.value / max }}
                  transition={{ duration: 0.8, ease: EASE }}
                />
              </div>
            </div>
          ))}
          <div className="border-t border-night-line pt-7">
            <p className="text-small text-night-muted">You save every month</p>
            <p className="mt-2 text-figure font-medium text-accent-2 tabular-nums">
              <Rupees value={t.saves} />
            </p>
            <p className="mt-3 text-small text-night-muted">Plus 10% off any new website while you’re on all-in-one.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
