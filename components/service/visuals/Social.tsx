"use client";

import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { Check } from "@/components/ui/Icons";
import { PostArt } from "./Art";

/* ───────── Hero: a phone with a live feed, and the work happening around it ───────── */
export function PhoneFeed() {
  const chips = [
    { text: "Scheduled · Tue, 6:30 pm", cls: "top-[10%] -left-2 sm:left-0" },
    { text: "Reel published", cls: "top-[44%] -right-2 sm:right-0" },
    { text: "Replied to a comment", cls: "bottom-[14%] left-0 sm:left-4" },
  ];
  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center">
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: -4 }}
        transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        className="relative aspect-[9/18.5] h-[92%] max-h-[600px] rounded-[44px] bg-ink p-2.5 shadow-float"
      >
        <div className="relative h-full overflow-hidden rounded-[36px] bg-white">
          <div className="flex items-center gap-3 px-4 pt-7 pb-3">
            <span className="grid size-10 place-items-center rounded-full bg-accent text-[13px] font-medium text-white">YB</span>
            <span className="text-[13px] leading-tight">
              <span className="block font-medium">yourbrand</span>
              <span className="text-muted">Bengaluru</span>
            </span>
          </div>
          {/* Feed scrolls slowly: an ambient loop, paused for reduced motion by the CSS marquee rule */}
          <div className="marquee h-full overflow-hidden px-1">
            <div className="marquee-track animate-marquee-y" style={{ ["--marquee-duration" as string]: "38s" }}>
              {[0, 1].map((copy) => (
                <div key={copy} className="grid grid-cols-3 gap-1 pb-1">
                  {Array.from({ length: 15 }, (_, i) => (
                    <PostArt key={i} v={i + copy} className="aspect-square rounded-[4px]" />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
      {chips.map((c, i) => (
        <motion.span
          key={c.text}
          initial={{ opacity: 0, y: 14, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE, delay: 1 + i * 0.35 }}
          className={cn(
            "absolute flex items-center gap-2 rounded-pill bg-white px-4 py-2.5 text-[13px] font-medium text-ink shadow-float",
            c.cls,
          )}
        >
          <span className="grid size-5 place-items-center rounded-full bg-accent text-white">
            <Check size={12} strokeWidth={2.8} />
          </span>
          {c.text}
        </motion.span>
      ))}
    </div>
  );
}

/* ───────── Signature: a Growth month fills in, posts, gets answered and reported ───────── */
type Kind = "post" | "carousel" | "reel";
// 28 days; 20 pieces placed like a real calendar (12 posts, 4 carousels, 4 reels) and 8 story days.
const PLAN: (Kind | null)[] = [
  "post",
  null,
  "reel",
  "post",
  null,
  "carousel",
  null,
  "post",
  "post",
  null,
  "reel",
  "post",
  null,
  "carousel",
  "post",
  "post",
  "post",
  null,
  "reel",
  "carousel",
  null,
  "post",
  null,
  "post",
  "reel",
  "post",
  "carousel",
  "post",
];
const STORIES = new Set([1, 4, 8, 12, 15, 19, 22, 26]);
const REPLIES = new Set([2, 5, 9, 13, 17, 20, 24, 27]);
const ADS = new Set([10, 19]);
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function MonthCalendar({ step }: { step: number }) {
  let n = 0;
  return (
    <div aria-hidden className="absolute inset-0 flex flex-col justify-center">
      <div className="relative rounded-[26px] bg-white p-3 text-ink shadow-float sm:p-5">
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="text-[13px] font-medium">Content calendar · Growth</span>
          <span className="label-mono text-muted">20 pieces + 8 stories</span>
        </div>
        <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
          {DAYS.map((d) => (
            <span key={d} className="pb-1 text-center text-[10px] text-muted">
              {d}
            </span>
          ))}
          {PLAN.map((kind, i) => {
            const idx = kind ? n++ : -1;
            return (
              <div key={i} className="relative aspect-square rounded-[8px] bg-surface p-0.5 sm:rounded-[10px]">
                <span className="absolute top-1 left-1.5 text-[9px] text-muted">{i + 1}</span>
                {kind && (
                  <>
                    {/* Plan: a dashed slot */}
                    <span className="absolute inset-[18%] rounded-[6px] border border-dashed border-ink/25" />
                    {/* Create: the design drops in */}
                    <motion.div
                      initial={false}
                      animate={{ opacity: step >= 1 ? 1 : 0, scale: step >= 1 ? 1 : 0.6 }}
                      transition={{ duration: 0.5, ease: EASE, delay: step >= 1 ? idx * 0.025 : 0 }}
                      className="absolute inset-[12%] overflow-hidden rounded-[6px]"
                    >
                      <PostArt v={idx} className="size-full" />
                      {kind === "reel" && (
                        <span className="absolute inset-0 grid place-items-center">
                          <span className="size-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-white" />
                        </span>
                      )}
                      {kind === "carousel" && <span className="absolute top-1 right-1 size-1.5 rounded-full bg-white shadow" />}
                    </motion.div>
                    {/* Publish: a posted tick */}
                    <motion.span
                      initial={false}
                      animate={{ opacity: step >= 2 ? 1 : 0, scale: step >= 2 ? 1 : 0 }}
                      transition={{ duration: 0.4, ease: EASE, delay: step >= 2 ? idx * 0.02 : 0 }}
                      className="absolute -top-1 -right-1 grid size-4 place-items-center rounded-full bg-ink text-white ring-2 ring-white"
                    >
                      <Check size={9} strokeWidth={3} />
                    </motion.span>
                  </>
                )}
                {STORIES.has(i) && (
                  <motion.span
                    initial={false}
                    animate={{ opacity: step >= 1 ? 1 : 0.35 }}
                    className="absolute bottom-1 left-1.5 size-1.5 rounded-full ring-1 ring-accent sm:size-2"
                  />
                )}
                {REPLIES.has(i) && (
                  <motion.span
                    initial={false}
                    animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 4 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="absolute right-1 bottom-1 h-2 w-3 rounded-[3px] rounded-bl-none bg-accent sm:h-2.5 sm:w-3.5"
                  />
                )}
                {ADS.has(i) && (
                  <motion.span
                    initial={false}
                    animate={{ opacity: step >= 4 ? 1 : 0, scale: step >= 4 ? 1 : 0.6 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="absolute bottom-0.5 left-1/2 -translate-x-1/2 rounded-pill bg-ink px-1.5 text-[8px] leading-[14px] font-medium text-white"
                  >
                    Ad
                  </motion.span>
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 px-1 text-[10px] text-muted">
          <span>▶ Reel</span>
          <span>● Carousel</span>
          <span className="flex items-center gap-1">
            <span className="size-2 rounded-full ring-1 ring-accent" /> Story
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2.5 rounded-[2px] bg-accent" /> Replies
          </span>
        </div>

        {/* Review: the month-end report slides over the calendar */}
        <AnimatePresence>
          {step >= 5 && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="absolute inset-x-4 bottom-4 rounded-[20px] bg-ink p-5 text-white shadow-float sm:inset-x-8"
            >
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-medium">Monthly report</span>
                <span className="label-mono text-white/50">Example</span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {["Reach", "Engagement", "Enquiries"].map((label, i) => (
                  <div key={label}>
                    <div className="flex h-14 items-end gap-1">
                      {[0.45, 0.6, 0.55, 0.8].map((h, j) => (
                        <motion.span
                          key={j}
                          initial={{ scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{ duration: 0.6, ease: EASE, delay: 0.3 + i * 0.1 + j * 0.05 }}
                          style={{ height: `${(h + i * 0.05) * 100}%` }}
                          className={cn("flex-1 origin-bottom rounded-[3px]", j === 3 ? "bg-accent" : "bg-white/25")}
                        />
                      ))}
                    </div>
                    <span className="mt-2 block text-[11px] text-white/60">{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
