import type { MetadataRoute } from "next";
import { brand, servicePages } from "@/lib/content";

/** Bump when the content of the pages changes meaningfully (pricing card, copy). */
const UPDATED = new Date("2026-12-30");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: brand.url, lastModified: UPDATED },
    ...servicePages.map((s) => ({ url: `${brand.url}/services/${s.slug}`, lastModified: UPDATED })),
  ];
}
