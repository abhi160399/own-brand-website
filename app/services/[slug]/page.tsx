import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { ServiceHero } from "@/components/service/ServiceHero";
import { Overview, Problems, Process } from "@/components/service/Storytelling";
import { Faq, OtherServices, Outcomes, Packages, Tools, Why, Work } from "@/components/service/Sections";
import { HeroVisual, Signature } from "@/components/service/Signature";
import { CareSchedule } from "@/components/service/visuals/Maintenance";
import { Savings } from "@/components/service/visuals/AllInOne";
import { brand, getPricedService, getServicePage, servicePages, type CompareRow } from "@/lib/content";
import { getStory } from "@/lib/services/stories";
import { inr } from "@/lib/format";
import { jsonLdString, serviceJsonLd } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getServicePage((await params).slug);
  if (!page) return {};
  const path = `/services/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title: `${page.metaTitle} | ${brand.name}`, description: page.metaDescription },
    twitter: { card: "summary_large_image", title: `${page.metaTitle} | ${brand.name}`, description: page.metaDescription },
  };
}

/** Turns the maintenance comparison rows into the dial's per-plan data. */
function maintenancePlans(rows: CompareRow[], tiers: { name: string; price: number }[]) {
  const row = (label: string) => rows.find((r) => r[0].startsWith(label));
  const per = { Monthly: 1, Fortnightly: 2, Weekly: 4, Daily: 30 } as Record<string, number>;
  const show = [
    "Software updates",
    "Backups",
    "Uptime, SSL, security checks",
    "Bug fixes",
    "Speed and form checks",
    "Payment and order checks",
    "Reporting",
  ];
  return tiers.map((t, i) => {
    const col = (label: string) => (row(label)?.[i + 1] as string | undefined) ?? "–";
    return {
      name: t.name,
      price: `${inr(t.price)} a month`,
      updates: per[col("Software updates")] ?? 1,
      backups: per[col("Backups")] ?? 4,
      hours: parseInt(col("Content and design changes"), 10) || 1,
      reply: col("Reply time").toLowerCase(),
      forms: col("Speed and form checks") !== "–",
      orders: col("Payment and order checks") !== "–",
      report: col("Reporting"),
      rows: show.map((label) => [label, col(label) === "–" ? "Not included" : col(label)] as [string, string]),
    };
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const page = getServicePage(slug);
  const story = getStory(slug);
  if (!page || !story) notFound();
  const svc = getPricedService(page.pricingId);
  const price = `From ${inr(svc.tiers[0].price)} ${svc.period} · excludes 18% GST`;

  return (
    <>
      <Nav />
      <main id="main">
        <ServiceHero theme={story.theme} name={page.name} {...story.hero} price={price}>
          <HeroVisual slug={slug} />
        </ServiceHero>

        <Overview {...story.overview} />
        <Problems {...story.problems} />

        {slug === "website-maintenance" ? (
          <CareSchedule features={story.features} plans={maintenancePlans(page.compare, svc.tiers)} />
        ) : (
          <Signature story={story} />
        )}

        <Process {...story.process} />
        <Outcomes {...story.outcomes} />
        {slug === "all-in-one" && (
          <Savings tiers={svc.tiers.map((t) => ({ name: t.name, price: t.price, saves: "saves" in t ? (t.saves ?? 0) : 0 }))} />
        )}
        {story.work && <Work {...story.work} />}
        <Tools {...story.tools} />
        <Why {...story.why} />
        <Packages page={page} />
        <Faq items={story.faqs} name={page.name} />
        <OtherServices current={slug} />
      </main>
      <Footer linkBase="/" cta={{ ...story.cta, service: page.name }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(serviceJsonLd(page)) }} />
    </>
  );
}
