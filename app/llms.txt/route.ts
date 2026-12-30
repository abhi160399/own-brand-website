import { about, brand, faq, getPricedService, mapsHref, pricing, servicePages } from "@/lib/content";
import { inr } from "@/lib/format";

/** /llms.txt: a plain-text summary for AI assistants, built from the same data as the site. */
export const dynamic = "force-static";

export function GET() {
  const services = servicePages
    .map((page) => {
      const svc = getPricedService(page.pricingId);
      const tiers = svc.tiers.map((t) => `${t.name} ${inr(t.price)} (${t.audience})`).join("; ");
      return `- [${page.name}](${brand.url}/services/${page.slug}): ${svc.summary} ${tiers}, ${svc.period}.`;
    })
    .join("\n");

  const questions = faq.items.map((f) => `- **${f.q}** ${f.a}`).join("\n");

  const body = `# ${brand.name}

> ${brand.description}

${about.paragraph}

## Contact

- Company: ${brand.legalName}
- Address: ${brand.address.street}, ${brand.city} (${brand.cityAlt}) ${brand.address.postalCode}, ${brand.region}, India ([map](${mapsHref}))
- Phone: ${brand.phone}
- WhatsApp: ${brand.whatsapp}
- Email: ${brand.email}
- Hours: ${brand.hours.label}
- Founder: ${brand.founder}, ${brand.founderRole}

## Services and prices

${pricing.note}

${services}

## Questions

${questions}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
