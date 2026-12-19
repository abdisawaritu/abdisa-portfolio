import type { Metadata } from "next";
import { hero } from "@/data/hero";
import { profile } from "@/data/profile";

/*
 * Site-wide metadata (docs/DESIGN.md, section 11 and task T34). The title and
 * description keep the role wording the owner approved (O9). They are shared
 * by the page title, the description and the Open Graph tags, so the three
 * always agree.
 */
export const siteTitle = `${profile.name} | ${profile.role}`;
export const siteDescription = `Portfolio of ${profile.name}, a ${profile.role} based in ${profile.location}.`;

/** The Open Graph tags that do not depend on the site's address. */
export const openGraphBase: NonNullable<Metadata["openGraph"]> = {
  type: "website",
  siteName: profile.name,
  title: siteTitle,
  description: siteDescription,
};

/*
 * The site's public address, or `null` when it is not known. It is never
 * written in the code (docs/DESIGN.md, O27). It comes from, in this order:
 *
 * 1. SITE_URL, a full address such as `https://example.com`, set by the owner
 *    in `.env.local` and in the Vercel project settings (for a custom domain);
 * 2. VERCEL_PROJECT_PRODUCTION_URL, which Vercel sets during its builds to the
 *    project's production domain (without `https://`): the shortest custom
 *    domain, or the project's vercel.app address when there is none.
 *
 * With neither (for example a local build), the canonical link and the
 * absolute Open Graph address are left out, because a made-up address would be
 * worse than none. Next.js reads both values at build time.
 */
export function getSiteUrl(): URL | null {
  const explicit = process.env.SITE_URL?.trim();
  if (explicit) {
    const url = parseHttpUrl(explicit);
    if (url) {
      return url;
    }
    console.warn(
      "SITE_URL is not a full http(s) address, so it is ignored. Use a value such as https://example.com.",
    );
  }

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  return vercelHost ? parseHttpUrl(`https://${vercelHost}`) : null;
}

/**
 * Schema.org data about the owner for search engines, built from the same
 * content as the page. The address of the site and the photo's full address are
 * left out when the site's address is not known.
 */
export function personJsonLd(siteUrl: URL | null) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    address: profile.location,
    sameAs: Object.values(profile.links).filter((link) => link !== null),
    ...(siteUrl ? { url: siteUrl.href } : {}),
    ...(siteUrl && hero.photo
      ? { image: new URL(hero.photo.src, siteUrl).href }
      : {}),
  };
}

function parseHttpUrl(value: string): URL | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url : null;
  } catch {
    return null;
  }
}
