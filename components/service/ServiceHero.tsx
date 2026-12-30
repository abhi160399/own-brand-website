"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { brand } from "@/lib/content";
import type { Theme } from "@/lib/services/stories";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { splitAccent, themes } from "./theme";

type Props = {
  theme: Theme;
  name: string;
  eyebrow: string;
  lines: [string, string];
  sub: string;
  price: string;
  children: ReactNode;
};

/** CSS entrance (see .fade-rise in globals.css): runs before hydration, no JS needed. */
const rise = (delay: number) => ({ className: "fade-rise", style: { "--d": `${delay}s` } as React.CSSProperties });

/** Breadcrumb, word-by-word masked headline, and a service-specific visual on the right. */
export function ServiceHero({ theme, name, eyebrow, lines, sub, price, children }: Props) {
  const t = themes[theme];
  const ref = useRef<HTMLElement>(null);
  // The visual drifts up a little slower than the page as the hero leaves: depth, not decoration.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -90]);

  let word = 0;
  const wordCount = lines.join(" ").replaceAll("**", "").split(" ").length;

  return (
    <section
      ref={ref}
      aria-labelledby="service-title"
      className={cn("grain relative mx-2 mt-2 overflow-clip rounded-slab md:mx-3 md:mt-3", t.slab)}
    >
      <div className="container-x grid min-h-[min(100svh,1000px)] items-center gap-12 pt-32 pb-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:pt-36 lg:pb-20">
        <div className="relative z-10">
          <nav aria-label="Breadcrumb" className={cn("label-mono", t.muted)}>
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-opacity hover:opacity-70">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/#services" className="transition-opacity hover:opacity-70">
                  Services
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className={t.text}>
                {name}
              </li>
            </ol>
          </nav>

          <div {...rise(0.05)}>
            <p className={cn("eyebrow mt-10", t.dark && "text-accent-2", theme === "accent" && "text-ink")}>{eyebrow}</p>
          </div>

          <h1 id="service-title" className="mt-5 text-display font-medium">
            {lines.map((line, li) => (
              <span key={li} className="block">
                {splitAccent(line).map((part, pi) =>
                  part
                    .split(" ")
                    .filter(Boolean)
                    .map((w, wi) => {
                      const i = word++;
                      return (
                        <span key={`${pi}-${wi}`}>
                          <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                            <span
                              className={cn("word-rise", pi % 2 === 1 && t.accent, pi % 2 === 1 && theme === "accent" && "text-white")}
                              style={{ "--d": `${0.12 + i * 0.06}s` } as React.CSSProperties}
                            >
                              {w}
                            </span>
                          </span>
                          {i < wordCount - 1 && " "}
                        </span>
                      );
                    }),
                )}
              </span>
            ))}
          </h1>

          <div {...rise(0.45)}>
            <p className={cn("mt-7 max-w-[34rem] text-lede", t.muted)}>{sub}</p>
          </div>

          <div {...rise(0.55)}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href={brand.ctaHref} variant={theme === "accent" ? "dark" : "primary"} magnetic>
                {brand.cta}
              </Button>
              <Button href="#packages" variant={t.dark ? "outline-light" : "secondary"} icon={false}>
                See packages
              </Button>
            </div>
          </div>

          <div {...rise(0.65)}>
            <p className={cn("label-mono mt-8", t.muted)}>{price}</p>
          </div>
        </div>

        <motion.div style={{ y }} className="relative h-[min(520px,62svh)] w-full sm:h-[min(580px,66svh)] lg:h-[min(640px,72svh)]">
          {children}
        </motion.div>
      </div>
    </section>
  );
}
