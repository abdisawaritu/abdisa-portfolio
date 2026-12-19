import { cacheLife } from "next/cache";
import { SocialLinkList } from "@/components/ui/SocialLinkList";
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
 * A footer link: body size, weight 500, `footer-text`, 44px minimum height for
 * the touch target (the same box as a navbar link). On hover it turns white and
 * is underlined, because `accent` must never be used on the footer
 * (docs/DESIGN.md, section 3).
 */
const linkClasses =
  "inline-flex min-h-11 items-center px-3 font-medium text-footer-text underline-offset-4 transition-colors duration-150 hover:text-white hover:underline motion-reduce:transition-none";

/*
 * The global focus ring is `accent`, which is only 2.66:1 on `footer`, so every
 * link in the footer uses the lighter `footer-focus` ring (9.90:1) instead.
 */
const footerClasses =
  "mt-auto bg-footer text-footer-text [&_a:focus-visible]:outline-footer-focus";

/**
 * The site footer (docs/DESIGN.md, sections 8 and 9), rendered by the root
 * layout after the page. `footer-text` on `footer`, 48px of padding above and
 * below.
 *
 * - A `<nav aria-label="Footer">` with the same section links as the navbar,
 *   in the same order, read from `src/data/navigation.ts`.
 * - The social profile icons, which reuse `SocialLinkList` in its footer tone
 *   (shown only for the profiles that have a URL).
 * - The copyright line: the year and the owner's name, nothing more.
 *
 * Layout: below 1024px everything is stacked (links, icons, copyright), with
 * 16px between the links and the icons. From 1024px the links are on the left
 * and the icons on the right of one row, and the copyright is on its own row
 * below, with 32px between the rows. The row starts at 1024px and not at
 * 768px because the section links and four icons do not fit side by side in
 * the 720px content width of a tablet (the last icon wrapped onto a second
 * row, found in browser testing). `lg:shrink-0` keeps the icons on one line, so
 * the links are the part that wraps. The `-ml-3` and `lg:-mr-2.5` offsets line
 * the first link's text and the last icon's glyph up with the page content's
 * edges, like the navbar and Hero.
 */
export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className={footerClasses}>
      <Container className="py-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* The id is where the mobile menu's no-JavaScript link leads. */}
          <nav id="footer-nav" aria-label="Footer">
            <ul className="-ml-3 flex flex-wrap gap-x-1">
              {navigation.map((item) => (
                <li key={item.sectionId}>
                  <a href={`/#${item.sectionId}`} className={linkClasses}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinkList
            links={profile.links}
            tone="footer"
            className="lg:ml-0 lg:-mr-2.5 lg:shrink-0"
          />
        </div>
        <p className="mt-8">
          © {year} {profile.name}
        </p>
      </Container>
    </footer>
  );
}
