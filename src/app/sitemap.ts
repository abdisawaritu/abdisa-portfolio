import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

/*
 * sitemap.xml: the site has one page. It is listed only when the site's address
 * is known (see `getSiteUrl`), because sitemap addresses must be absolute.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return siteUrl ? [{ url: siteUrl.href }] : [];
}
