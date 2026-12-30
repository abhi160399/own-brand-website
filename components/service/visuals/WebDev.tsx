"use client";

import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { Check, Lock, WhatsApp } from "@/components/ui/Icons";

const draw = (delay: number) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { pathLength: { duration: 0.9, ease: EASE, delay }, opacity: { duration: 0.2, delay } },
});
const fill = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6, ease: EASE, delay },
});

function Chrome({ url = "yourbrand.in", secure = true, dark }: { url?: string; secure?: boolean; dark?: boolean }) {
  return (
    <div className={cn("flex items-center gap-3 border-b px-4 py-3", dark ? "border-white/10" : "border-ink/8")}>
      <span className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className={cn("size-2.5 rounded-full", dark ? "bg-white/20" : "bg-ink/12")} />
        ))}
      </span>
      <span
        className={cn(
          "flex flex-1 items-center gap-2 rounded-pill px-3 py-1.5 text-[12px] transition-colors duration-500",
          dark ? "bg-white/8 text-white/70" : "bg-surface text-muted",
        )}
      >
        <Lock size={11} className={cn("transition-colors duration-500", secure ? "text-accent-deep" : "opacity-30")} /> {url}
      </span>
    </div>
  );
}

/* ───────── Hero: a page draws itself as a wireframe, fills in, then takes an enquiry ───────── */
export function BrowserSketch() {
  const stroke = { fill: "none", stroke: "#111114", strokeWidth: 1.2, strokeOpacity: 0.35 };
  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center">
      <div className="relative w-full max-w-[600px]">
        <div className="overflow-hidden rounded-[22px] bg-white shadow-glow ring-1 ring-white/10">
          <Chrome />
          <svg viewBox="0 0 400 270" className="block w-full">
            {/* wireframe */}
            <motion.rect x="20" y="16" width="44" height="10" rx="5" {...stroke} {...draw(0.3)} />
            {[250, 286, 322].map((x, i) => (
              <motion.line key={x} x1={x} y1="21" x2={x + 24} y2="21" {...stroke} {...draw(0.35 + i * 0.05)} />
            ))}
            <motion.rect x="20" y="52" width="190" height="18" rx="4" {...stroke} {...draw(0.5)} />
            <motion.rect x="20" y="76" width="140" height="18" rx="4" {...stroke} {...draw(0.6)} />
            <motion.line x1="20" y1="110" x2="196" y2="110" {...stroke} {...draw(0.7)} />
            <motion.line x1="20" y1="121" x2="170" y2="121" {...stroke} {...draw(0.75)} />
            <motion.rect x="20" y="138" width="86" height="24" rx="12" {...stroke} {...draw(0.85)} />
            <motion.rect x="226" y="48" width="154" height="116" rx="12" {...stroke} {...draw(0.6)} />
            {[20, 147, 274].map((x, i) => (
              <motion.rect key={x} x={x} y="188" width="106" height="62" rx="10" {...stroke} {...draw(1 + i * 0.08)} />
            ))}
            {/* fills */}
            <motion.g {...fill(1.5)}>
              <rect x="20" y="16" width="44" height="10" rx="5" fill="#111114" />
              <rect x="20" y="52" width="190" height="18" rx="4" fill="#111114" />
              <rect x="20" y="76" width="140" height="18" rx="4" fill="#111114" />
              <rect x="20" y="138" width="86" height="24" rx="12" fill="#c93e00" />
              <rect x="226" y="48" width="154" height="116" rx="12" fill="#fff3ec" />
              <circle cx="336" cy="82" r="16" fill="#fb4b00" />
              <path d="M226 164 L276 112 L310 140 L338 118 L380 156 L380 164 Z" fill="#111114" />
              {[20, 147, 274].map((x, i) => (
                <rect key={x} x={x} y="188" width="106" height="62" rx="10" fill={i === 1 ? "#fb4b00" : "#f5f5f5"} />
              ))}
            </motion.g>
          </svg>
        </div>

        {/* Cursor travels to the call to action and clicks */}
        <motion.div
          className="absolute top-0 left-0"
          initial={{ x: "70%", y: "95%", opacity: 0 }}
          animate={{ x: ["70%", "16%", "16%"], y: ["95%", "58%", "58%"], opacity: [0, 1, 1] }}
          transition={{ duration: 1.1, ease: EASE, delay: 2.1, times: [0, 0.8, 1] }}
          style={{ width: "100%", height: "100%" }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" className="drop-shadow">
            <path d="M4 3l7 17 2.5-7L21 10z" fill="#111114" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE, delay: 3.3 }}
          className="absolute -top-5 -right-2 flex items-center gap-3 rounded-[18px] bg-white px-4 py-3 text-ink shadow-float sm:-right-6"
        >
          <span className="grid size-8 place-items-center rounded-full bg-accent text-white">
            <Check size={16} strokeWidth={2.6} />
          </span>
          <span className="text-[13px] leading-tight">
            <span className="block font-medium">New enquiry</span>
            <span className="text-muted">from your website</span>
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
          className="absolute -bottom-6 -left-2 rounded-[16px] bg-night-2 px-4 py-3 font-mono text-[11px] leading-relaxed text-white/80 shadow-float ring-1 ring-white/10 sm:-left-8"
        >
          <span className="text-accent-2">export default</span> function <span className="text-white">Home</span>() {"{"}
          <br />
          &nbsp;&nbsp;return &lt;<span className="text-accent-2">Hero</span> cta=&quot;Book a call&quot; /&gt;
          <br />
          {"}"}
        </motion.div>
      </div>
    </div>
  );
}

/* ───────── Signature: the site assembles layer by layer as the visitor scrolls ───────── */
export function BuildLayers({ step }: { step: number }) {
  const on = (n: number) => step >= n;
  const show = (n: number) => ({
    initial: false as const,
    animate: { opacity: on(n) ? 1 : 0, y: on(n) ? 0 : 12 },
    transition: { duration: 0.6, ease: EASE },
  });
  const cards = [0, 1, 2];

  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center">
      <div className="relative w-full max-w-[640px]">
        <div className="overflow-hidden rounded-[22px] bg-white text-ink shadow-float ring-1 ring-white/10">
          <Chrome secure={on(2)} url={on(2) ? "https://yourbrand.in" : "yourbrand.in"} />
          {/* build progress bar */}
          <div className="h-0.5 bg-surface">
            <motion.div
              className="h-full origin-left bg-accent"
              initial={false}
              animate={{ scaleX: on(2) ? 1 : 0 }}
              transition={{ duration: 1.2, ease: EASE }}
            />
          </div>
          <div className="relative aspect-[16/11] p-[5%]">
            {/* Structure: dashed outlines are always there underneath */}
            <div className="flex items-center justify-between">
              <span className={cn("h-3 w-16 rounded-pill", on(1) ? "bg-ink" : "border border-dashed border-ink/30")} />
              <span className="flex items-center gap-3">
                {[0, 1, 2].map((i) => (
                  <span key={i} className={cn("h-1.5 w-8 rounded-pill", on(1) ? "bg-ink/50" : "border border-dashed border-ink/30")} />
                ))}
                <motion.span {...show(4)} className="relative grid size-6 place-items-center rounded-full bg-ink text-[10px] text-white">
                  2
                </motion.span>
              </span>
            </div>

            <div className="mt-[6%] grid grid-cols-[1.1fr_0.9fr] gap-[5%]">
              <div>
                <div className={cn("rounded-md p-1 transition-colors duration-500", !on(1) && "border border-dashed border-ink/30")}>
                  <motion.p
                    initial={false}
                    animate={{ opacity: on(1) ? 1 : 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="text-[clamp(16px,2.4vw,26px)] leading-[1.05] font-medium tracking-[-0.04em]"
                  >
                    Made for the people you serve.
                  </motion.p>
                </div>
                <div className={cn("mt-3 h-1.5 w-4/5 rounded-pill", on(1) ? "bg-ink/15" : "border border-dashed border-ink/30")} />
                <div className={cn("mt-2 h-1.5 w-3/5 rounded-pill", on(1) ? "bg-ink/15" : "border border-dashed border-ink/30")} />
                <span
                  className={cn(
                    "mt-4 inline-flex h-7 items-center rounded-pill px-4 text-[11px] font-medium transition-colors duration-500",
                    on(1) ? "bg-accent-deep text-white" : "border border-dashed border-ink/30 text-transparent",
                  )}
                >
                  Book a call
                </span>
              </div>
              <div
                className={cn(
                  "relative overflow-hidden rounded-xl transition-colors duration-500",
                  on(1) ? "bg-accent-tint" : "border border-dashed border-ink/30",
                )}
              >
                <motion.div
                  initial={false}
                  animate={{ opacity: on(1) ? 1 : 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0"
                >
                  <span className="absolute top-[18%] right-[18%] size-[22%] rounded-full bg-accent" />
                  <span className="absolute inset-x-0 bottom-0 h-[42%] bg-ink [clip-path:polygon(0_100%,0_40%,30%_0,55%_45%,75%_20%,100%_60%,100%_100%)]" />
                </motion.div>
              </div>
            </div>

            <div className="mt-[6%] grid grid-cols-3 gap-[4%]">
              {cards.map((i) => (
                <div
                  key={i}
                  className={cn(
                    "relative aspect-[5/3] overflow-hidden rounded-xl transition-colors duration-500",
                    on(1) ? (i === 1 ? "bg-accent" : "bg-surface") : "border border-dashed border-ink/30",
                  )}
                >
                  <motion.div
                    {...show(4)}
                    className="absolute inset-x-2 bottom-2 flex items-center justify-between rounded-lg bg-white px-2 py-1 text-[10px] font-medium"
                  >
                    ₹{[1499, 2299, 999][i].toLocaleString("en-IN")}
                    <span className="rounded-pill bg-ink px-1.5 text-white">Add</span>
                  </motion.div>
                </div>
              ))}
            </div>

            {/* Leads: a form slides over, WhatsApp button appears */}
            <motion.div
              initial={false}
              animate={{ opacity: on(3) ? 1 : 0, x: on(3) ? 0 : 24 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="absolute top-[14%] right-[4%] w-[42%] rounded-2xl bg-white p-3 shadow-float ring-1 ring-ink/8"
            >
              <p className="text-[11px] font-medium">Get a callback</p>
              {["Name", "Phone"].map((f) => (
                <div key={f} className="mt-2 rounded-md bg-surface px-2 py-1.5 text-[10px] text-muted">
                  {f}
                </div>
              ))}
              <div className="mt-2 rounded-md bg-accent-deep py-1.5 text-center text-[10px] font-medium text-white">Send</div>
            </motion.div>
            <motion.span
              initial={false}
              animate={{ opacity: on(3) ? 1 : 0, scale: on(3) ? 1 : 0.6 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="absolute right-[4%] bottom-[5%] grid size-9 place-items-center rounded-full bg-[#25D366] text-white shadow-float"
            >
              <WhatsApp size={18} />
            </motion.span>
          </div>
        </div>

        {/* Build badge */}
        <motion.div
          initial={false}
          animate={{ opacity: on(2) ? 1 : 0, y: on(2) ? 0 : 10 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="absolute -top-4 left-6 flex gap-2"
        >
          {["Next.js", "SSL", "SEO-ready"].map((b) => (
            <span key={b} className="rounded-pill bg-white px-3 py-1 text-[11px] font-medium text-ink shadow-soft">
              {b}
            </span>
          ))}
        </motion.div>

        {/* Integrations orbit the browser */}
        <AnimatePresence>
          {on(5) &&
            ["CRM", "Booking", "Payments"].map((label, i) => (
              <motion.span
                key={label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
                className={cn(
                  "absolute flex items-center gap-2 rounded-pill bg-accent px-3.5 py-2 text-[12px] font-medium text-ink shadow-float",
                  ["-bottom-5 left-[8%]", "-bottom-5 left-[40%]", "right-[8%] -bottom-5"][i],
                )}
              >
                <span className="size-1.5 rounded-full bg-ink" /> {label}
              </motion.span>
            ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
