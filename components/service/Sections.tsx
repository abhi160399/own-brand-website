import Link from "next/link";
import { getPricedService, pricing, servicePages, type ServicePage } from "@/lib/content";
import type { ServiceStory } from "@/lib/services/stories";
import { getCaseStudy } from "@/lib/services/work";
import { inr } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Accordion } from "@/components/ui/Accordion";
import { CompareTable } from "@/components/ui/CompareTable";
import { ArrowRight, ArrowUpRight, Check, Lock } from "@/components/ui/Icons";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { TierCard } from "@/components/ui/TierCard";

const pad = "py-[clamp(88px,6rem+4vw,168px)]";

/* ───────── Outcomes: an editorial two-column list, not cards ───────── */
export function Outcomes({ title, items }: ServiceStory["outcomes"]) {
  return (
    <section aria-labelledby="outcomes-title" className={cn("container-x", pad)}>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 id="outcomes-title" className="max-w-[16ch] text-title font-medium">
          {title}
        </h2>
        <p className="eyebrow">Benefits</p>
      </div>
      <RevealGroup className="mt-14 grid border-t border-line md:grid-cols-2">
        {items.map((it, i) => (
          <Reveal
            key={it.title}
            className={cn("group border-b border-line py-9 md:py-12", i % 2 === 0 ? "md:border-r md:pr-12" : "md:pl-12")}
          >
            <p className="label-mono text-accent-deep">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-4 text-heading font-medium transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
              {it.title}
            </h3>
            <p className="mt-3 max-w-[44ch] text-body text-muted">{it.body}</p>
          </Reveal>
        ))}
      </RevealGroup>
    </section>
  );
}

/* ───────── Tools: one slow marquee of names ───────── */
export function Tools({ title, intro, items }: ServiceStory["tools"]) {
  return (
    <section aria-labelledby="tools-title" className="pb-[clamp(88px,6rem+4vw,168px)]">
      <div className="container-x flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
        <h2 id="tools-title" className="text-heading font-medium">
          {title}
        </h2>
        <p className="text-body text-muted">{intro}</p>
      </div>
      <ul className="sr-only">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div aria-hidden className="mt-10 border-y border-line py-7">
        <Marquee duration={45} gap={40}>
          {items.map((t) => (
            <span
              key={t}
              className="flex items-center gap-10 text-[clamp(28px,1.6rem+1.8vw,56px)] font-medium tracking-[-0.04em] whitespace-nowrap"
            >
              {t}
              <span className="size-2.5 rounded-full bg-accent" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/* ───────── Work: real case studies only ───────── */
export function Work({ title, ids, alsoFor }: NonNullable<ServiceStory["work"]>) {
  const studies = ids.map(getCaseStudy).filter((c) => !!c);
  return (
    <section aria-labelledby="work-title" className={cn("container-x", "pb-[clamp(88px,6rem+4vw,168px)]")}>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 id="work-title" className="text-title font-medium">
          {title}
        </h2>
        <p className="eyebrow">Case studies</p>
      </div>
      <div className="mt-14 flex flex-col gap-6">
        {studies.map((c, i) => (
          <Reveal key={c.id}>
            <article className="grid gap-10 rounded-[32px] bg-surface p-6 md:p-10 lg:grid-cols-2 lg:gap-14 lg:p-12">
              {/* Type-led browser frame: the client's own domain and line, no stand-in screenshot. */}
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${c.client} (opens in a new tab)`}
                className={cn(
                  "group relative flex min-h-[320px] flex-col overflow-hidden rounded-[24px] bg-night text-white shadow-float",
                  i % 2 === 1 && "lg:order-2",
                )}
              >
                <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3.5">
                  <span className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-white/20" />
                    <span className="size-2.5 rounded-full bg-white/20" />
                    <span className="size-2.5 rounded-full bg-white/20" />
                  </span>
                  <span className="flex flex-1 items-center gap-2 rounded-pill bg-white/8 px-3 py-1.5 text-[13px] text-white/70">
                    <Lock size={12} /> {c.url.replace("https://", "")}
                  </span>
                </div>
                <div className="relative flex flex-1 flex-col justify-end p-7 md:p-10">
                  <span
                    aria-hidden
                    className="absolute -top-10 -right-6 text-[clamp(140px,18vw,240px)] leading-none font-medium tracking-[-0.07em] text-white/[0.04]"
                  >
                    {c.client.slice(0, 2)}
                  </span>
                  <p className="label-mono text-accent-2">{c.industry}</p>
                  <p className="mt-4 max-w-[18ch] text-[clamp(28px,1.5rem+1.6vw,44px)] leading-[1.05] font-medium tracking-[-0.04em]">
                    {c.line}
                  </p>
                  <span className="mt-8 inline-flex items-center gap-2 text-small text-white/70 transition-colors group-hover:text-white">
                    Visit the live site{" "}
                    <ArrowUpRight size={16} className="transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                  </span>
                </div>
              </a>
              <div className="flex flex-col">
                <h3 className="text-heading font-medium">{c.client}</h3>
                <p className="mt-4 text-body text-muted">{c.brief}</p>
                <p className="label-mono mt-8 text-ink">What we shipped</p>
                <ul className="mt-4 flex flex-col gap-3 text-small text-ink-soft">
                  {c.shipped.map((s) => (
                    <li key={s} className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-tint text-accent-deep">
                        <Check size={13} strokeWidth={2.4} />
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
                <ul aria-label="Built with" className="mt-8 flex flex-wrap gap-2">
                  {c.stack.map((s) => (
                    <li key={s} className="rounded-pill bg-white px-3.5 py-1.5 text-[13px] font-medium ring-1 ring-line">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {alsoFor && (
        <p className="mt-8 text-body text-muted">
          We have also built for <span className="text-ink">{alsoFor.join(", ")}</span>.
        </p>
      )}
    </section>
  );
}

/* ───────── Why us: numbered manifesto on a dark slab ───────── */
export function Why({ title, items }: ServiceStory["why"]) {
  return (
    <section aria-labelledby="why-title" className="grain mx-2 rounded-slab bg-night text-white md:mx-3">
      <div className={cn("container-x", pad)}>
        <p className="eyebrow text-accent-2">Why choose us</p>
        <h2 id="why-title" className="mt-4 max-w-[18ch] text-title font-medium">
          {title}
        </h2>
        <RevealGroup className="mt-16 grid gap-x-12 gap-y-14 md:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.title} className="flex gap-6 border-t border-night-line pt-8">
              <span className="text-[clamp(40px,2rem+1.5vw,64px)] leading-none font-medium tracking-[-0.05em] text-accent-2 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-subheading font-medium">{it.title}</h3>
                <p className="mt-3 max-w-[40ch] text-body text-night-muted">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/* ───────── Packages: tiers, the full comparison on demand, add-ons and terms ───────── */
function Bullets({ items, dot }: { items: string[]; dot?: boolean }) {
  return (
    <ul className="mt-4 flex flex-col gap-3 text-small text-ink-soft">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3">
          {dot ? (
            <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-mute-2" />
          ) : (
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-tint text-accent-deep">
              <Check size={13} strokeWidth={2.4} />
            </span>
          )}
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Packages({ page }: { page: ServicePage }) {
  const svc = getPricedService(page.pricingId);
  const columns = svc.tiers.map((t) => t.name) as [string, string, string];
  const label = page.name.replace(/ packages$/i, "");

  return (
    <section id="packages" aria-labelledby="packages-title" className={cn("scroll-mt-24", pad)}>
      <div className="container-x">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Packages and pricing</p>
            <h2 id="packages-title" className="mt-4 text-title font-medium">
              {label} packages
            </h2>
          </div>
          <p className="max-w-[40ch] text-body text-muted">
            {columns.map((c, i) => `${c} ${inr(svc.tiers[i].price)}`).join(" · ")}, {svc.period}. {pricing.note.split(".")[0]}.
          </p>
        </div>

        <RevealGroup className="mx-auto mt-12 grid max-w-[560px] gap-5 lg:max-w-none lg:grid-cols-3">
          {svc.tiers.map((tier) => (
            <TierCard key={tier.name} tier={tier} period={svc.period} service={page.name} />
          ))}
        </RevealGroup>

        <details className="group mt-10 rounded-[28px] border border-line bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-[28px] px-6 py-5 text-body font-medium md:px-8 md:py-6 [&::-webkit-details-marker]:hidden">
            Compare every detail of the {label.toLowerCase()} packages
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface transition-transform duration-500 ease-out-expo group-open:rotate-90">
              <ArrowRight size={16} />
            </span>
          </summary>
          <div className="px-3 pb-3 md:px-4 md:pb-4">
            <CompareTable caption={`${page.name}: what each package includes`} columns={columns} rows={page.compare} />
            {page.secondary && (
              <div className="mt-8 px-3">
                <h3 className="text-subheading font-medium">{page.secondary.title}</h3>
                <p className="mt-2 max-w-[60ch] text-small text-muted">{page.secondary.intro}</p>
                <div className="mt-5">
                  <CompareTable caption={page.secondary.title} columns={columns} rows={page.secondary.rows} firstHeader="New website" />
                </div>
              </div>
            )}
          </div>
        </details>

        {page.notes && (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {page.notes.map((n) => (
              <div key={n.title} className="rounded-[24px] bg-accent-tint p-7">
                <h3 className="text-subheading font-medium">{n.title}</h3>
                <p className="mt-2 text-body text-ink-soft">{n.body}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {page.addOns && (
            <div className="rounded-[24px] border border-line bg-white p-7">
              <h3 className="text-subheading font-medium">Add-ons</h3>
              <table className="mt-4 w-full border-collapse text-left text-small">
                <caption className="sr-only">{page.name} add-ons and prices</caption>
                <tbody>
                  {page.addOns.map(([item, price]) => (
                    <tr key={item} className="border-t border-line first:border-0">
                      <th scope="row" className="py-2.5 pr-4 font-normal text-ink-soft">
                        {item}
                      </th>
                      <td className="py-2.5 text-right font-medium whitespace-nowrap tabular-nums">{price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div className="rounded-[24px] border border-line bg-white p-7">
            {page.everyPackage && (
              <>
                <h3 className="text-subheading font-medium">In every package</h3>
                <p className="mt-4 text-small text-ink-soft">{page.everyPackage}</p>
              </>
            )}
            {page.notIncluded && (
              <>
                <h3 className={cn("text-subheading font-medium", page.everyPackage && "mt-8")}>Not included</h3>
                <Bullets items={page.notIncluded} dot />
              </>
            )}
          </div>
          <div className="rounded-[24px] border border-line bg-white p-7">
            <h3 className="text-subheading font-medium">Terms</h3>
            <Bullets items={page.terms} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
export function Faq({ items, name }: { items: ServiceStory["faqs"]; name: string }) {
  return (
    <section aria-labelledby="faq-title" className="mx-2 rounded-slab bg-surface md:mx-3">
      <div className={cn("container-x grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20", pad)}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-title" className="mt-4 text-title font-medium">
            {name}, answered.
          </h2>
          <p className="mt-5 max-w-[36ch] text-body text-muted">Something else on your mind? Ask us on WhatsApp or in a 15-minute call.</p>
        </div>
        <Accordion items={items} />
      </div>
    </section>
  );
}

/* ───────── Other services: horizontal index ───────── */
export function OtherServices({ current }: { current: string }) {
  const others = servicePages.filter((s) => s.slug !== current);
  return (
    <section aria-labelledby="more-title" className={cn("container-x", pad)}>
      <h2 id="more-title" className="text-heading font-medium">
        Explore other services
      </h2>
      <ul className="mt-8 border-t border-line">
        {others.map((o) => {
          const s = getPricedService(o.pricingId);
          return (
            <li key={o.slug} className="border-b border-line">
              <Link href={`/services/${o.slug}`} className="group flex items-center justify-between gap-6 py-6 md:py-7">
                <span className="text-[clamp(24px,1.2rem+1.4vw,40px)] font-medium tracking-[-0.04em] transition-transform duration-500 ease-out-expo group-hover:translate-x-3">
                  {o.name}
                </span>
                <span className="flex items-center gap-5">
                  <span className="hidden text-small text-muted sm:block">
                    From {inr(s.tiers[0].price)} {s.period}
                  </span>
                  <span className="grid size-11 place-items-center rounded-full bg-surface transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <ArrowUpRight size={18} />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
