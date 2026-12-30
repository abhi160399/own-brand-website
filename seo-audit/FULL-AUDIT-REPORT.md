# ITBIZone website: full SEO audit

**Audited:** 30 December 2026
**Scope:** the one-page site at `localhost:3000`, checked against its source code and a production build (`next build` + `next start`). The live domain was not reachable for this audit, so there is no Google field data (Search Console, CrUX, GA4), backlink data or live rankings.
**Business type:** creative/digital agency with a physical office in Bengaluru (agency + local service hybrid).

## Executive summary

**SEO health score: 56 / 100**

| Category | Weight | Score | Weighted |
|---|---|---|---|
| Technical SEO | 22% | 68 | 15.0 |
| Content quality | 23% | 45 | 10.4 |
| On-page SEO | 20% | 60 | 12.0 |
| Schema / structured data | 10% | 55 | 5.5 |
| Performance (Core Web Vitals) | 10% | 55 | 5.5 |
| AI search readiness | 10% | 50 | 5.0 |
| Images | 5% | 60 | 3.0 |
| **Total** | | | **56** |

The foundations are good. The page is statically prerendered, has a sound title, description and canonical, uses `lang="en-IN"`, ships Organization and LocalBusiness schema, and loads fast. The score is held back by placeholder content presented as real, pricing that crawlers can't see, a large layout shift in the hero, and a site that is one page deep for a business selling six services.

### Top 5 critical and high issues

1. **Placeholder testimonials, client logos, stats and projects are presented as real.** Nine named testimonials, a "Trusted by" logo strip, "80+ projects / 72% return" stats and nine case studies are all invented. This is the biggest trust (E-E-A-T) problem on the site, and fake reviews breach Google's policies and Indian consumer-protection rules. *Critical before launch.*
2. **Crawlers see the prices for only one of six services.** The pricing tabs render only the selected service into the HTML. Prices for creatives, social media, websites, maintenance and marketing never appear in the served page.
3. **Layout shift (CLS) of 0.92 in the hero.** Google rates above 0.25 as "poor". Almost all of it comes from the reel tile, whose `top/left/width/height` is animated on scroll.
4. **Contact details conflict, and there is no street address.** The site uses +91 63603 54678 and abhishek@itbizone.com. The pricing card uses +91 95351 11129, info@itbizone.com and a full T. Dasarahalli address the site never shows. Local rankings depend on consistent name, address and phone (NAP).
5. **Services on the site don't match what you sell.** The Services section describes brand identity, product design, mobile apps and Shopify stores. The pricing card's main offers (social media creatives, social media management, maintenance, digital marketing) get one row of chips and no copy, so nothing targets searches like "digital marketing agency in Bengaluru".

### Top 5 quick wins (under an hour each)

1. Add a space between heading lines. Text-based crawlers currently read "perform.zone by zone", "needsto", "agency,more" and "whotrust".
2. Add `app/robots.ts` and `app/sitemap.ts`, since both URLs return 404 today.
3. Replace the 59 `href="#"` links (socials and testimonial LinkedIn icons) with real URLs, or remove them.
4. Fill in the LocalBusiness schema: street address, PIN code, opening hours (Mon–Fri, 9 am–6 pm), geo coordinates, and `sameAs` profile links.
5. Write alt text for the nine project images, and mention "Bengaluru" alongside "Bangalore". The address and the pricing card use Bengaluru, and both spellings get searched.

---

## Technical SEO (68)

| Check | Result |
|---|---|
| Rendering | ✅ Statically prerendered (`○ /`). Full HTML is served, 27 KB gzipped, TTFB 10 ms locally |
| Status / 404 | ✅ 200 for `/`, real 404 for unknown paths |
| `robots.txt` | ❌ 404. Crawling is allowed by default, but there is no sitemap pointer |
| `sitemap.xml` | ❌ 404 |
| Canonical | ⚠️ `https://itbizone.com` (apex). The pricing card prints **www**.itbizone.com. Pick one host and 301-redirect the other |
| Meta robots | ✅ `index, follow` |
| Language | ✅ `<html lang="en-IN">`, `og:locale en_IN` |
| HTTPS / HSTS | ⏳ Can't check until deployed |
| Security headers | ❌ None set: no `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` or frame protection. `X-Powered-By: Next.js` is exposed |
| Internal links | ⚠️ 95 links: 59 are `href="#"` placeholders, and the rest are on-page anchors. There are no crawlable sub-pages |
| Icons | ⚠️ `icon.svg` only. No `apple-icon` and no web manifest |
| Mobile | ✅ Responsive viewport meta. The mobile layout was not checked on a real device in this audit |

## Content quality (45)

**E-E-A-T**
- **Trust ❌:** the testimonials, client logos, stats and case studies are placeholders (they are flagged `PLACEHOLDER` in `lib/content.ts`) but read as real. Remove them, or replace them with real, attributable ones, before launch.
- **Experience ⚠️:** there are no real case studies yet. "Full case studies on request" is honest, but one or two real projects with outcomes would do more than nine invented ones.
- **Expertise ⚠️:** the founder is named (FAQ card, footer), but there is no bio, photo, LinkedIn link or credentials.
- **Authority ❌:** there are no off-site signals: social profiles are `#`, and there are no Google Business Profile, Clutch, GoodFirms or Behance links.

**Positioning mismatch**

| Pricing card sells | Site copy covers |
|---|---|
| All-in-one monthly plans | – |
| Social media creatives | "Social Media" chip only |
| Social media management | "Social Media" chip only |
| Website development | ✅ "Websites & Web Apps" |
| Website maintenance | Mentioned in "Why us" only |
| Digital marketing (SEO, Google/Meta ads) | "SEO", "Google Ads" chips only |
| – | Brand identity, product design, mobile apps, Shopify (not priced) |

**Other**
- Word count is healthy at about 2,300 visible words, and the copy is clear and specific.
- The page title says "Brand, Web & Product Studio", while the pricing card says "Everything digital, under one roof". Decide which positioning leads, then align the title, H1 and Services.
- "Bengaluru" appears nowhere on the site.

## On-page SEO (60)

| Element | Finding |
|---|---|
| Title (55 chars) | ✅ Good length. ⚠️ Doesn't mention digital marketing or social media, which are half the offer |
| Meta description (117 chars) | ✅ Good. Could add "Bengaluru" and a call to action |
| H1 | ⚠️ "Building brands and products that perform. zone by zone." It has no service or location keyword, and it reads "perform.zone" in raw text |
| Heading text | ❌ Two-line headings render with no space between lines ("Everything a brand needsto launch and grow."). The fix is in `TwoToneHeading.tsx` and the hero H1 |
| H2/H3 outline | ✅ Logical: one H1, 9 H2s, H3s under each |
| Pricing content | ❌ Only the active tab is in the DOM, so 5 of 6 services' prices and packages are invisible to crawlers |
| Meta keywords | ℹ️ Ignored by Google, and it lists "mobile app development", which isn't priced. Safe to remove |
| Social tags | ✅ Open Graph and Twitter tags complete, 1200×630 share image |

## Schema / structured data (55)

**Present:** one JSON-LD `@graph` with `Organization` (name, url, logo, email, founder, contactPoint) and `LocalBusiness` + `ProfessionalService` (description, image, phone, email, city-level address, areaServed, priceRange).

**Missing or wrong**
- `PostalAddress` has only locality, region and country. Add `streetAddress` and `postalCode` (560057) from the pricing card.
- No `geo`, `openingHoursSpecification` (Mon–Fri 09:00–18:00) or `hasMap`.
- `telephone` is the WhatsApp number, which differs from the card's main line. Fix this after the NAP decision.
- No `sameAs` (social and directory profiles) and no `WebSite` node.
- The real prices are a good fit for `hasOfferCatalog` → `Offer` (priceCurrency INR, with `priceSpecification` noting that GST is excluded).
- **Don't add** `Review` or `AggregateRating` markup for the current testimonials. Marking up invented reviews violates Google's guidelines.
- **Don't add** `FAQPage` markup expecting Google rich results. Since 2023 those are limited to government and health sites. The on-page FAQ is still useful for AI answers.

## Performance (55)

Measured on a production build in desktop Chrome (1920 px) over localhost, so network cost is near zero. These are lab numbers, not field data.

| Metric | Result | Rating |
|---|---|---|
| LCP | ~0.64 s | ✅ Good (≤ 2.5 s) |
| FCP | ~0.44 s | ✅ |
| CLS (worst 5 s window while scrolling) | **0.92** | ❌ Poor (> 0.25) |
| INP | No long tasks recorded. Not measured with real interactions | ⏳ |
| First-load JS | 226 KB (102 KB shared) | ✅ Reasonable for GSAP + Motion + Lenis |

- **CLS source:** the hero reel layer (`div.invisible.absolute.z-10…` in `Hero.tsx`) is animated through `top`, `left`, `width` and `height`. Animating `transform` (translate/scale) gives the same effect without layout shifts.
- **Video:** two `<video>` elements (desktop and mobile) both point to the 4.8 MB film with `preload="metadata"`. Locally, Chrome buffered about 4 s of it before any scrolling. Use `preload="none"`, since the poster already covers the first frame, and render only the element for the current breakpoint.
- The hero's centre collage tile (`/work/showreel.webp`) loads eagerly with `priority`, but the reel always covers it, so those bytes are wasted.

## Images (60)

- ✅ Served through `next/image` as AVIF/WebP with responsive `srcset`, lazy loading below the fold, and explicit dimensions.
- ❌ All 28 images have `alt=""`. That's right for the decorative hero collage and the logo (whose link has an aria-label), but the nine **project images** in Selected Work should describe the work ("Kora Pay rent-splitting app: two phone screens").
- ⚠️ The project images are placeholder illustrations, and their blue/violet palette predates the orange rebrand.

## AI search readiness (50)

- ✅ Clear, quotable facts: INR prices, timelines (2/4/8 weeks), payment terms and a six-question FAQ.
- ❌ No `llms.txt`.
- ❌ Most pricing is missing from the HTML (see On-page), and AI crawlers generally don't run JavaScript or click tabs.
- ❌ Heading text runs words together ("needsto"), which hurts how passages get extracted.
- ⚠️ No entity signals: no `sameAs`, no Google Business Profile, no third-party mentions. AI answers about "agencies in Bengaluru" draw heavily on these.
- ✅ No `robots.txt`, so GPTBot, ClaudeBot, PerplexityBot and Google-Extended aren't blocked. When you add robots.txt, decide this on purpose.

## Local SEO notes

The business has a real office (T. Dasarahalli, Bengaluru 560057) and serves local clients, so local search matters:
- Create or claim a **Google Business Profile** with the exact same name, address and phone as the site.
- Put the full address, phone, hours and a map link on the site, in the footer or a contact block.
- List the same NAP on Justdial, Sulekha, Clutch, GoodFirms and LinkedIn.
- Ask real clients for Google reviews. These replace the placeholder testimonials.

## Limitations

- No live-domain checks (HTTPS, redirects, real headers, indexation).
- No Google API data, backlink data or SERP positions (those tools aren't connected).
- Mobile layout and INP were not tested on a real device.
- Performance was measured over localhost, so expect slower LCP on real networks, especially mobile.
