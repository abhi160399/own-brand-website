# Sitemap validation report: ITBIZone

Checked on 30 December 2026. New site: `app/sitemap.ts`, tested on the dev server. Old site: the one live today at https://www.itbizone.com.

## Summary

The new sitemap is valid and clean: 7 URLs, every one returns 200, is indexable, and its canonical matches its sitemap URL. It is listed in robots.txt and covers every page the site links to.

**The problem is the launch, not the sitemap.** The old site live today lists 15 URLs, and 11 of them don't exist on the new site. All 11 return 200 now and would return 404 after the switch, so the rankings and links they've earned would be lost. They need redirects or replacement pages before the new site goes live.

## New sitemap: checks

| Check | Result |
|---|---|
| Valid XML, correct namespace, `application/xml` | Pass |
| URL count (limit 50,000) | Pass: 7 |
| Every URL returns 200 | Pass: 7 of 7 |
| No noindexed URLs | Pass (`index, follow` on all) |
| Canonical matches the sitemap URL | Pass: 7 of 7 |
| No redirected URLs, HTTPS only, no duplicates | Pass |
| `<priority>` / `<changefreq>` (ignored by Google) | Pass: not used |
| Listed in robots.txt | Pass: `Sitemap: https://www.itbizone.com/sitemap.xml` |
| Linked pages missing from the sitemap | Pass: none |
| Sitemap URLs that nothing links to | Pass: none |
| Unknown service slugs return 404, not a thin page | Pass |
| `lastmod` | Low: all seven share one hand-set date (`UPDATED` in `app/sitemap.ts`). It's accurate today; bump it whenever the pricing or copy changes |

## Old URLs the new site would break

| Old URL (live, 200) | New site | Suggested handling |
|---|---|---|
| `/services/graphic-design` | 404 | 301 → `/services/social-media-creatives` |
| `/services/ui-ux-design` | 404 | 301 → `/services/website-development` |
| `/services/ecommerce-development` | 404 | 301 → `/services/website-development` (Premium covers online stores) |
| `/services/app-development` | 404 | 301 → `/services/website-development`, unless you still offer apps |
| `/case-studies/opencredit` | 404 | **Keep as a page**: real client work, which the new site currently lacks |
| `/case-studies/right-assets-management` | 404 | **Keep as a page**, as above |
| `/quote` | 404 | 301 → `/#contact` |
| `/contact` | 404 | 301 → `/#contact` |
| `/careers` | 404 | Keep a page if you hire; otherwise 301 → `/` |
| `/privacy-policy` | 404 | **Keep as a page**: needed for trust, and for Google and Meta ads |
| `/terms-of-service` | 404 | **Keep as a page** |

Pages kept should be added to `app/sitemap.ts`. Redirected URLs should not appear in it.

## Other notes

- The old robots.txt allows named AI search crawlers and blocks `/api/`. The new one allows everything, which covers those crawlers too, and the new site has no `/api/`, so nothing is lost.
- `itbizone.com` already redirects to `www` on the live site, matching the new canonical.
- After launch: submit the new sitemap in Search Console, watch Pages → "Not found (404)" for a few weeks, and keep the redirects for at least a year.
