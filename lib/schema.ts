import { brand, footer, getPricedService, mapsHref, servicePages, type ServicePage } from "@/lib/content";

const ORG = `${brand.url}/#organization`;
const BUSINESS = `${brand.url}/#localbusiness`;
const SITE = `${brand.url}/#website`;

const sameAs = footer.socials.map((s) => s.href).filter(Boolean);

const address = {
  "@type": "PostalAddress",
  streetAddress: brand.address.street,
  addressLocality: brand.city,
  addressRegion: brand.region,
  postalCode: brand.address.postalCode,
  addressCountry: brand.country,
};

const telephone = brand.phone.replace(/\s/g, "");

/** Lowest-tier price for a service, as a schema.org Offer (prices exclude GST). */
function fromOffer(page: ServicePage) {
  const svc = getPricedService(page.pricingId);
  return {
    "@type": "Offer",
    url: `${brand.url}/services/${page.slug}`,
    itemOffered: { "@type": "Service", name: page.name, url: `${brand.url}/services/${page.slug}` },
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      minPrice: svc.tiers[0].price,
      priceCurrency: "INR",
      valueAddedTaxIncluded: false,
      ...(svc.period === "a month" ? { unitText: "MONTH", unitCode: "MON" } : {}),
    },
  };
}

/** Site-wide graph, rendered once in app/layout.tsx. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": SITE,
      url: brand.url,
      name: brand.name,
      inLanguage: "en-IN",
      publisher: { "@id": ORG },
    },
    {
      "@type": "Organization",
      "@id": ORG,
      name: brand.name,
      legalName: brand.legalName,
      url: brand.url,
      logo: { "@type": "ImageObject", url: `${brand.url}/itbizone-logo.webp`, width: 1561, height: 274 },
      email: brand.email,
      telephone,
      address,
      founder: { "@type": "Person", name: brand.founder, jobTitle: brand.founderRole },
      contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone, email: brand.email, areaServed: "IN" },
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": BUSINESS,
      name: brand.name,
      description: brand.description,
      url: brand.url,
      image: `${brand.url}/opengraph-image`,
      logo: `${brand.url}/itbizone-logo.webp`,
      telephone,
      email: brand.email,
      address,
      hasMap: mapsHref,
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: brand.hours.days,
        opens: brand.hours.opens,
        closes: brand.hours.closes,
      },
      areaServed: [
        { "@type": "City", name: brand.city },
        { "@type": "Country", name: "India" },
      ],
      priceRange: "₹2,500 – ₹1,50,000",
      parentOrganization: { "@id": ORG },
      ...(sameAs.length ? { sameAs } : {}),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services and packages",
        itemListElement: servicePages.map(fromOffer),
      },
    },
  ],
};

/** Service + breadcrumb graph for one /services/[slug] page. */
export function serviceJsonLd(page: ServicePage) {
  const svc = getPricedService(page.pricingId);
  const url = `${brand.url}/services/${page.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.name,
        serviceType: page.name,
        description: page.metaDescription,
        url,
        provider: { "@id": BUSINESS },
        areaServed: [
          { "@type": "City", name: brand.city },
          { "@type": "Country", name: "India" },
        ],
        offers: svc.tiers.map((t) => ({
          "@type": "Offer",
          name: `${page.name}: ${t.name}`,
          description: t.audience,
          url,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: t.price,
            priceCurrency: "INR",
            valueAddedTaxIncluded: false,
            ...(svc.period === "a month" ? { unitText: "MONTH", unitCode: "MON" } : {}),
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: brand.url },
          { "@type": "ListItem", position: 2, name: page.name, item: url },
        ],
      },
    ],
  };
}

/** Escapes "<" so content can never close the <script> tag early. */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
