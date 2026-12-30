"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { getServicePage, pricing } from "@/lib/content";
import { cn } from "@/lib/cn";
import { ArrowRight } from "@/components/ui/Icons";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealGroup } from "@/components/ui/Reveal";
import { TierCard } from "@/components/ui/TierCard";
import { TwoToneHeading } from "@/components/ui/TwoToneHeading";

function ServiceTabs({ active, onChange }: { active: number; onChange: (i: number) => void }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = pricing.services.length;

  const onKeyDown = (e: KeyboardEvent) => {
    const next =
      e.key === "ArrowRight"
        ? (active + 1) % count
        : e.key === "ArrowLeft"
          ? (active - 1 + count) % count
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? count - 1
              : null;
    if (next === null) return;
    e.preventDefault();
    onChange(next);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Services"
      onKeyDown={onKeyDown}
      className="inline-flex flex-wrap justify-center gap-1 rounded-[28px] bg-surface p-1 ring-1 ring-line"
    >
      {pricing.services.map((s, i) => (
        <button
          key={s.id}
          ref={(el) => {
            refs.current[i] = el;
          }}
          id={`pricing-tab-${s.id}`}
          type="button"
          role="tab"
          aria-selected={active === i}
          aria-controls={`pricing-panel-${s.id}`}
          tabIndex={active === i ? 0 : -1}
          onClick={() => onChange(i)}
          className={cn(
            "label-mono relative rounded-pill px-4 py-2.5 transition-colors duration-300 md:px-5",
            active === i ? "text-white" : "text-muted hover:text-ink",
          )}
        >
          {active === i && (
            <motion.span
              layoutId="pricing-tab-pill"
              className="absolute inset-0 rounded-pill bg-ink shadow-cta"
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
            />
          )}
          <span className="relative">{s.tab}</span>
        </button>
      ))}
    </div>
  );
}

export function Pricing() {
  const [active, setActive] = useState(0);

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section-y relative overflow-hidden">
      {/* Rendered via CSS content so it's purely decorative (not read or contrast-checked as text). */}
      <span
        aria-hidden
        data-watermark={pricing.watermark}
        className="pointer-events-none absolute top-[clamp(40px,5vw,96px)] left-1/2 -translate-x-1/2 text-[clamp(6rem,20vw,19rem)] leading-none font-semibold tracking-[-0.06em] whitespace-nowrap text-ink/[0.035] select-none before:content-[attr(data-watermark)]"
      />

      <div className="container-x relative">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <Eyebrow>{pricing.eyebrow}</Eyebrow>
          <TwoToneHeading id="pricing-title" lines={[pricing.titleMuted, `**${pricing.titleDark}**`]} className="mt-5" />
          <p className="mt-6 max-w-[560px] text-lede text-muted">{pricing.intro}</p>
          <div className="mt-9">
            <ServiceTabs active={active} onChange={setActive} />
          </div>
        </div>

        {/* Every panel is in the HTML, inactive ones `hidden`, so search engines and AI tools
            see all six services' prices, not just the selected tab. */}
        {pricing.services.map((service, i) => {
          const isActive = i === active;
          const page = getServicePage(service.slug);
          return (
            <div
              key={service.id}
              id={`pricing-panel-${service.id}`}
              role="tabpanel"
              aria-labelledby={`pricing-tab-${service.id}`}
              hidden={!isActive}
              className="mx-auto mt-10 max-w-[1180px] md:mt-12"
            >
              <motion.div initial={false} animate={{ opacity: isActive ? 1 : 0 }} transition={{ duration: 0.35 }}>
                <p className="text-center text-body text-ink-soft">{service.summary}</p>

                <RevealGroup className="mx-auto mt-10 grid max-w-[560px] gap-5 lg:max-w-none lg:grid-cols-3">
                  {service.tiers.map((tier) => (
                    <TierCard key={tier.name} tier={tier} period={service.period} service={page?.name} />
                  ))}
                </RevealGroup>

                <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-small text-ink-soft">
                  {service.terms.map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                      {t}
                    </li>
                  ))}
                </ul>

                {page && (
                  <p className="mt-6 text-center">
                    <Link
                      href={`/services/${page.slug}`}
                      className="group inline-flex items-center gap-2 text-small font-medium text-accent-deep underline-offset-4 hover:underline"
                    >
                      Full {page.name.toLowerCase()} comparison, add-ons and terms
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </p>
                )}
              </motion.div>
            </div>
          );
        })}

        <p className="mx-auto mt-8 max-w-[760px] text-center text-small text-muted">{pricing.note}</p>
      </div>
    </section>
  );
}
