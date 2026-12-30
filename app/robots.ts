import type { MetadataRoute } from "next";
import { brand } from "@/lib/content";

/** Everything is public, AI crawlers included: being cited by AI search is a goal. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${brand.url}/sitemap.xml`,
  };
}
