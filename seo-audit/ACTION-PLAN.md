# ITBIZone SEO action plan

Prioritised from the audit of 30 December 2026 (score 56/100). Each item names where to fix it. "Effort" is a rough developer estimate.

**Status, 30 December 2026:** all code fixes are done and checked in a production build. What's left needs your content or accounts; see "Still needs you" at the end.

## Critical: before launch

| # | Fix | Status |
|---|---|---|
| C1 | Remove or replace the placeholder testimonials, client logo strip, stats and case studies | **Done (hidden).** Switched off with `features` in `lib/content.ts`; the Work and Reviews nav links hide with them. Turn each on once real content is in |
| C2 | One host, the other 301-redirected | **Done in code.** `next.config.ts` redirects `itbizone.com` to `https://www.itbizone.com`, matching the canonical and the pricing card. Point both DNS names at the host |

## High: within a week

| # | Fix | Status |
|---|---|---|
| H1 | All six pricing panels in the HTML | **Done.** Every panel is rendered; inactive ones use `hidden`. All 18 prices are in the page source |
| H2 | Hero layout shift (CLS 0.92) | **Done: CLS 0.003.** The reel keeps a fixed full-frame layout box and moves only with transforms; the frame is held with CSS `position: sticky` in place of a ScrollTrigger pin (the pin's switch to `position: fixed` was also scored as a shift) |
| H3 | One phone, email, full address and hours | **Done.** Pricing-card details used everywhere: +91 95351 11129 (phone and WhatsApp), contact@itbizone.com, T. Dasarahalli address, Mon–Fri 9–6. Footer, FAQ, schema and llms.txt all read from `brand` |
| H4 | Replace the `href="#"` links | **Done.** None left. Social links show only once you fill in their URLs in `footer.socials` |
| H5 | Services match what you sell | **Done.** Six services, each with a description that's always in the HTML and a link to its own page |
| H6 | Headings run together | **Done** (`TwoToneHeading`, hero H1) |

## Medium: within a month

| # | Fix | Status |
|---|---|---|
| M1 | robots.txt and sitemap.xml | **Done** (`app/robots.ts`, `app/sitemap.ts`: home plus six service pages) |
| M2 | Full LocalBusiness schema, WebSite node, offer catalog | **Done** (`lib/schema.ts`). `geo` coordinates left out until you confirm the exact map pin; `sameAs` fills itself from `footer.socials` |
| M3 | Security headers, no X-Powered-By | **Done** (`next.config.ts`). HSTS is 2 years without `includeSubDomains`/`preload`; add those once every subdomain serves HTTPS |
| M4 | Title, H1 and description with "Bengaluru" | **Done** |
| M5 | Video `preload="none"` | **Done.** The hidden breakpoint's video never loads, because playback starts only when it's on screen |
| M6 | Image alt text, no `priority` on the covered tile | **Done.** `imageAlt` field added for projects (fill it in when Work is switched on) |
| M7 | llms.txt | **Done**, generated at `/llms.txt` from the same data as the site, so prices can't drift |
| M8 | Founder bio | **Needs you**: photo, experience, LinkedIn |
| M9 | Google Business Profile, reviews, directories | **Needs you** (off-site) |

## Strategic: next quarter

| # | Fix | Status |
|---|---|---|
| S1 | A page per service | **Done.** `/services/[slug]` × 6, built from the pricing card: packages, full comparison table, add-ons, notes, terms, Service + Offer + BreadcrumbList schema |
| S2 | Real case-study pages | Needs real projects |
| S3 | Blog or guides | Not started |
| S4 | Search Console and GA4 | After launch: submit `https://www.itbizone.com/sitemap.xml` |

## Low: backlog

- ~~Remove the `keywords` meta tag~~ Done.
- ~~Apple touch icon and web manifest~~ Done (`app/apple-icon.tsx`, `app/manifest.ts`).
- Refresh the placeholder project illustrations to the orange palette, or replace them with real screenshots (the hero collage and Services previews still use them).

## Still needs you

1. ~~Confirm the phone and email~~ Confirmed 30 December 2026: **+91 95351 11129** for phone and WhatsApp, and **contact@itbizone.com**.
2. Social profile URLs → `footer.socials` in `lib/content.ts`.
3. Real testimonials (with permission), client logos, stats and projects → then flip `features`.
4. Founder bio and photo.
5. Google Business Profile with exactly the same name, address and phone; then Clutch, GoodFirms, Justdial, LinkedIn.
6. Search Console + GA4 after launch.
