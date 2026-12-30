"use client";

import { motion } from "motion/react";
import { brand, type PricedService, type Tier } from "@/lib/content";
import { GST, inr } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";
import { revealItem } from "@/components/ui/Reveal";

/**
 * One package (Starter / Growth / Premium). Place inside a RevealGroup.
 * `service` is read by screen readers and crawlers only, so the 18 "Starter / Growth /
 * Premium" headings on the home page each say which service they belong to.
 */
export function TierCard({
  tier,
  period,
  service,
  as: Heading = "h3",
}: {
  tier: Tier;
  period: PricedService["period"];
  service?: string;
  as?: "h2" | "h3";
}) {
  const dark = !!tier.featured;
  const perk = tier.saves ? `You save ${inr(tier.saves)} a month` : tier.perk;

  return (
    <motion.article
      variants={revealItem}
      className={cn(
        "relative flex flex-col overflow-hidden rounded-[32px] p-8",
        dark ? "gradient-border grain text-white shadow-glow" : "border border-line bg-white shadow-soft",
      )}
    >
      {dark && (
        <span aria-hidden className="pointer-events-none absolute -top-32 -right-24 size-80 rounded-full bg-accent/40 blur-[100px]" />
      )}

      <div className="relative flex items-center justify-between gap-3">
        <Heading className="text-subheading font-medium">
          {tier.name}
          {service && <span className="sr-only"> {service} package</span>}
        </Heading>
        {dark && (
          <span className="label-mono rounded-pill bg-accent-deep px-3 py-1.5 text-[11px] tracking-[0.12em] text-white shadow-cta">
            Recommended
          </span>
        )}
      </div>
      <p className={cn("relative mt-2 text-small", dark ? "text-night-muted" : "text-muted")}>{tier.audience}</p>

      <div className="relative mt-7">
        <div className="flex items-end gap-2">
          <span className="text-headline font-medium tabular-nums">{inr(tier.price)}</span>
          <span className={cn("pb-1 text-small", dark ? "text-night-muted" : "text-muted")}>{period}</span>
        </div>
        <p className={cn("mt-2 text-small tabular-nums", dark ? "text-night-muted" : "text-muted")}>
          {inr(tier.price * (1 + GST))} with GST
        </p>
      </div>

      {perk && (
        <p
          className={cn(
            "relative mt-5 self-start rounded-pill px-3 py-1.5 text-small font-medium",
            dark ? "bg-white/10 text-white" : "bg-accent-tint text-accent-deep",
          )}
        >
          {perk}
        </p>
      )}

      <ul className={cn("relative mt-7 flex flex-col gap-3.5 border-t pt-7", dark ? "border-night-line" : "border-line")}>
        {tier.highlights.map((h) => (
          <li key={h} className="flex items-start gap-3 text-small">
            <span
              className={cn(
                "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                dark ? "bg-accent text-white" : "bg-accent-tint text-accent-deep",
              )}
            >
              <Check size={13} strokeWidth={2.4} />
            </span>
            <span className={dark ? "text-white/90" : "text-ink-soft"}>{h}</span>
          </li>
        ))}
      </ul>

      <div className="relative mt-auto pt-9">
        <Button href={brand.ctaHref} variant={dark ? "primary" : "dark"} className="w-full justify-between">
          {`Choose ${tier.name}`}
        </Button>
      </div>
    </motion.article>
  );
}
