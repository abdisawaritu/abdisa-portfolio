import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

/*
 * robots.txt: every page may be crawled. The sitemap is named only when the
 * site's address is known (see `getSiteUrl`), because it must be absolute.
 */
export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: { userAgent: "*", allow: "/" },
    ...(siteUrl ? { sitemap: new URL("/sitemap.xml", siteUrl).href } : {}),
  };
}
