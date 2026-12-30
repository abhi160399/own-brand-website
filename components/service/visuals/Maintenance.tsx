"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import type { ServiceStory } from "@/lib/services/stories";
import { EASE } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { Check, Lock } from "@/components/ui/Icons";

/* ───────── Hero: the month's checks tick through, one by one ───────── */
const CHECKS = [
  ["Backup completed", "Today, 2:00 am"],
  ["Software updated", "Today, 2:10 am"],
  ["SSL certificate valid", "Renews automatically"],
  ["Uptime check passed", "Checked just now"],
  ["Contact form tested", "Delivered to your inbox"],
] as const;

export function StatusBoard() {
  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center">
      <div className="relative w-full max-w-[520px]">
        <div className="rounded-[28px] bg-white p-5 text-ink shadow-float ring-1 ring-ink/5 sm:p-7">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[14px] font-medium">
              <Lock size={14} className="text-accent-deep" /> yourbrand.in
            </span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.8, duration: 0.6 }}
              className="flex items-center gap-2 rounded-pill bg-accent-tint px-3 py-1 text-[12px] font-medium text-accent-deep"
            >
              <span className="size-1.5 rounded-full bg-accent" /> All checks passed
            </motion.span>
          </div>
          <ul className="mt-6 flex flex-col">
            {CHECKS.map(([label, meta], i) => (
              <li key={label} className="flex items-center gap-4 border-t border-line py-3.5">
                <span className="relative grid size-7 shrink-0 place-items-center">
                  <motion.span
                    className="absolute inset-0 rounded-full border-2 border-ink/10 border-t-accent"
                    initial={{ rotate: 0, opacity: 1 }}
                    animate={{ rotate: 360, opacity: 0 }}
                    transition={{
                      rotate: { duration: 0.5, delay: 0.4 + i * 0.45, ease: "linear" },
                      opacity: { delay: 0.9 + i * 0.45, duration: 0.2 },
                    }}
                  />
                  <motion.span
                    className="grid size-7 place-items-center rounded-full bg-accent text-white"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 420, damping: 18, delay: 0.9 + i * 0.45 }}
                  >
                    <Check size={14} strokeWidth={2.8} />
                  </motion.span>
                </span>
                <span className="flex-1 text-[14px] font-medium">{label}</span>
                <span className="text-[12px] text-muted">{meta}</span>
              </li>
            ))}
          </ul>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 3.1 }}
          className="absolute -bottom-12 left-4 rounded-[18px] bg-ink px-5 py-3.5 text-white shadow-float sm:-left-6"
        >
          <span className="block text-[12px] text-white/60">Changes this month</span>
          <span className="text-[15px] font-medium">2 of 4 hours left</span>
        </motion.div>
      </div>
    </div>
  );
}

/* ───────── Signature: a month of care on a dial; switch plans to see it change ───────── */
type Plan = {
  name: string;
  price: string;
  updates: number;
  backups: number;
  hours: number;
  reply: string;
  forms: boolean;
  orders: boolean;
  report: string;
  rows: [string, string][];
};

export function CareSchedule({ features, plans }: { features: ServiceStory["features"]; plans: Plan[] }) {
  const [active, setActive] = useState(1);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const p = plans[active];

  const ring = (n: number, r: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      // Rounded: server and browser trig can differ in the last digit, which breaks hydration.
      return { x: Math.round((200 + Math.cos(a) * r) * 100) / 100, y: Math.round((200 + Math.sin(a) * r) * 100) / 100 };
    });

  return (
    <section ref={ref} aria-labelledby="care-title" className="mx-2 overflow-clip rounded-slab bg-surface md:mx-3">
      <div className="container-x grid items-center gap-14 py-[clamp(88px,6rem+4vw,168px)] lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          <motion.svg aria-hidden viewBox="0 0 400 400" style={{ rotate }} className="size-full">
            {/* day ticks */}
            {ring(30, 192).map((pt, i) => (
              <circle key={i} cx={pt.x} cy={pt.y} r="1.2" fill="#111114" opacity="0.25" />
            ))}
            {/* backups */}
            <AnimatePresence>
              {ring(p.backups, 172).map((pt, i) => (
                <motion.circle
                  key={`b${p.backups}-${i}`}
                  cx={pt.x}
                  cy={pt.y}
                  initial={{ r: 0 }}
                  animate={{ r: p.backups > 10 ? 4 : 7 }}
                  exit={{ r: 0 }}
                  transition={{ duration: 0.4, ease: EASE, delay: i * 0.012 }}
                  fill="#111114"
                />
              ))}
            </AnimatePresence>
            {/* updates */}
            <AnimatePresence>
              {ring(p.updates, 140).map((pt, i) => (
                <motion.circle
                  key={`u${p.updates}-${i}`}
                  cx={pt.x}
                  cy={pt.y}
                  initial={{ r: 0 }}
                  animate={{ r: 11 }}
                  exit={{ r: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: i * 0.06 }}
                  fill="#fb4b00"
                />
              ))}
            </AnimatePresence>
            {/* always-on checks */}
            <circle cx="200" cy="200" r="112" fill="none" stroke="#c93e00" strokeWidth="2" strokeDasharray="2 5" />
            {/* forms / orders */}
            <motion.circle cx="200" cy="114" initial={false} animate={{ r: p.forms ? 6 : 0 }} fill="#ff8a4c" />
            <motion.circle cx="286" cy="200" initial={false} animate={{ r: p.orders ? 6 : 0 }} fill="#ff8a4c" />
          </motion.svg>

          {/* Centre stays upright */}
          <div className="absolute inset-[30%] grid place-items-center rounded-full bg-white text-center shadow-soft">
            <div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={p.hours}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="text-[clamp(40px,6vw,64px)] leading-none font-medium tracking-[-0.06em]"
                >
                  {p.hours}h
                </motion.p>
              </AnimatePresence>
              <p className="mt-1 text-[12px] text-muted">of changes a month</p>
            </div>
          </div>
          <div className="absolute inset-x-0 -bottom-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-muted">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-ink" /> Backups
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-accent" /> Updates
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-px w-3 border-t-2 border-dotted border-accent-deep" /> Always-on checks
            </span>
          </div>
        </div>

        <div>
          <p className="eyebrow">{features.eyebrow}</p>
          <h2 id="care-title" className="mt-4 text-title font-medium">
            {features.title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-body text-muted">{features.intro}</p>

          <div role="tablist" aria-label="Maintenance plans" className="mt-8 inline-flex rounded-pill bg-white p-1.5 shadow-soft">
            {plans.map((pl, i) => (
              <button
                key={pl.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls="care-panel"
                onClick={() => setActive(i)}
                className={cn(
                  "relative rounded-pill px-5 py-2.5 text-small font-medium transition-colors duration-300",
                  i === active ? "text-white" : "text-ink hover:text-accent-deep",
                )}
              >
                {i === active && (
                  <motion.span
                    layoutId="care-pill"
                    className="absolute inset-0 rounded-pill bg-ink"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{pl.name}</span>
              </button>
            ))}
          </div>

          <div id="care-panel" role="tabpanel" aria-label={`${p.name} plan`} className="mt-8">
            <p className="text-body">
              <span className="font-medium">{p.price}</span> <span className="text-muted">· replies within {p.reply}</span>
            </p>
            <dl className="mt-5 border-t border-line">
              {p.rows.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 border-b border-line py-3.5">
                  <dt className="text-small text-muted">{k}</dt>
                  <dd className="text-right text-small font-medium">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={`${p.name}-${v}`}
                        className="block"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                      >
                        {v}
                      </motion.span>
                    </AnimatePresence>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Every task, for crawlers and screen readers that skip the dial */}
          <ul className="sr-only">
            {features.items.map((it) => (
              <li key={it.title}>
                {it.title}: {it.body}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
