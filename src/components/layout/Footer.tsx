import { cacheLife } from "next/cache";
import Image from "next/image";
import { SocialLinkList } from "@/components/ui/SocialLinkList";
import { about } from "@/data/about";
import { footerTagline } from "@/data/footer";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { Container } from "./Container";

/*
 * The copyright year (docs/DESIGN.md, O7). `cacheComponents` is on, so a plain
 * `new Date()` in a Server Component fails the prerender. Reading the year
 * inside a `"use cache"` function is the fix in the bundled Next.js docs
 * (node_modules/next/dist/docs/messages/blocking-prerender-current-time.md):
 * the page stays prerendered and the year is in the first HTML, with no client
 * JavaScript. The `days` profile revalidates after one day, so a running
 * server shows the new year within about a day of New Year. A host that only
 * serves static files would need a rebuild in January (O1).
 */
async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");

  return new Date().getFullYear();
}

/*
 * The footer is dark in both themes, so it has its own colors (`footer-*` in
 * globals.css). The global focus ring is `accent`, which is only 2.66:1 on
 * `footer`, so every link here uses the lighter `footer-focus` ring (9.90:1).
 * A blue light falls from the top left.
 */
const footerClasses =
  "mt-auto bg-footer bg-radial-[at_15%_0%] from-footer-electric/10 to-transparent to-55% text-footer-text [&_a:focus-visible]:outline-footer-focus";

const headingClasses =
  "text-label tracking-[0.2em] text-footer-electric uppercase";

/*
 * A quick link: `footer-text`, white under the pointer, 44px high and at least
 * 44px wide for the touch target. A blue line grows under its text from the
 * left, under the pointer and with keyboard focus.
 */
const linkClasses =
  "group/link inline-flex min-h-11 min-w-11 items-center font-medium text-footer-text transition-colors duration-150 hover:text-white motion-reduce:transition-none";

const underlineClasses =
  "relative py-0.5 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-footer-electric after:transition-transform after:duration-300 group-hover/link:after:scale-x-100 group-focus-visible/link:after:scale-x-100 motion-reduce:after:transition-none";

/* "Back to top": a pill that lifts and glows, and its arrow moves up. */
const topClasses =
  "group/top inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-footer-electric/30 px-5 font-medium text-footer-text transition duration-200 hover:border-footer-electric hover:text-white hover:shadow-[0_0_1.25rem] hover:shadow-footer-electric/35 motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none";

/**
 * The site footer (docs/DESIGN.md, sections 8 and 9), rendered by the root
 * layout after the page, in three parts:
 *
 * - The brand: the logo mark and name, the professional title and a short
 *   introduction.
 * - The quick links, a `<nav aria-label="Footer">` with the same sections as
 *   the navbar, read from `src/data/navigation.ts`, and the social profile
 *   icons (`SocialLinkList` in its footer tone, only those with a URL).
 * - The bottom line: the year, the name, "All rights reserved." and a link back
 *   to the top. It leads to `#top`, the id of `<body>` (layout.tsx), so it
 *   needs no script, and the page scrolls smoothly unless the visitor prefers
 *   reduced motion.
 *
 * Layout: one column below 768px. From 768px the brand has a row of its own,
 * with the links and icons side by side below it. From 1024px all three are
 * side by side. The quick links are in two columns where there is room, read
 * down each column.
 */
export async function Footer() {
  const year = await getCurrentYear();
  const hasProfiles = Object.values(profile.links).some(Boolean);

  return (
    <footer className={footerClasses}>
      <div
        aria-hidden="true"
        className="h-px bg-linear-to-r from-transparent via-footer-electric to-transparent"
      />
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-x-6">
          <div className="md:col-span-12 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <Image
                src="/images/logo/mark-on-dark.png"
                alt=""
                width={48}
                height={32}
                unoptimized
                className="h-[32px] w-[48px] shrink-0"
              />
              <p className="text-h3 text-white">{profile.name}</p>
            </div>
            <p className="mt-4 font-medium text-footer-electric">{about.role}</p>
            <p className="mt-2 max-w-sm text-balance text-footer-muted">
              {footerTagline}
            </p>
          </div>
          {/* The id is where the mobile menu's no-JavaScript link leads. */}
          <nav
            id="footer-nav"
            aria-label="Footer"
            className="@container md:col-span-7 lg:col-span-4"
          >
            <h2 className={headingClasses}>Quick links</h2>
            <ul className="mt-3 grid grid-cols-1 gap-x-8 @min-[18rem]:grid-flow-col @min-[18rem]:grid-cols-2 @min-[18rem]:grid-rows-4">
              {navigation.map((item) => (
                <li key={item.sectionId}>
                  <a href={`/#${item.sectionId}`} className={linkClasses}>
                    <span className={underlineClasses}>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {hasProfiles ? (
            <div className="md:col-span-5 lg:col-span-3">
              <h2 className={headingClasses}>Connect</h2>
              <SocialLinkList
                links={profile.links}
                tone="footer"
                className="mt-4"
              />
            </div>
          ) : null}
        </div>
        <div className="mt-12 flex flex-col items-start gap-4 border-t border-footer-electric/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-footer-muted">
            © {year} {profile.name}. All rights reserved.
          </p>
          <a href="#top" className={topClasses}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
              className="size-5 shrink-0 text-footer-electric transition-transform duration-200 motion-safe:group-hover/top:-translate-y-0.5"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  );
}
