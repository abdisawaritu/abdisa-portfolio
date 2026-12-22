import type { NextConfig } from "next";

/*
 * Security headers for every response. Vercel adds Strict-Transport-Security
 * itself. The Content-Security-Policy only limits what the site never does (a
 * changed base address, plug-ins, being framed, and forms that post anywhere
 * but here or Formspree), so it does not restrict the scripts Next.js needs.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Content-Security-Policy",
    value:
      "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self' https://formspree.io",
  },
];

/*
 * Addresses of the previous website (a template on the owner's cPanel hosting,
 * docs/DEPLOYMENT.md), which people may have saved or shared: the CV file and
 * its two pages. They lead to the new site's CV and sections, so old links
 * keep working after abdisawaritu.com moves here. They are permanent (308).
 */
const previousSiteRedirects = [
  {
    source: "/documents/Abdisa_Waritu_CV.pdf",
    destination: "/documents/abdisa-waritu-cv.pdf",
    permanent: true,
  },
  { source: "/index.html", destination: "/", permanent: true },
  { source: "/service-details.html", destination: "/#feature", permanent: true },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Do not name the framework in an `X-Powered-By` header.
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return previousSiteRedirects;
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
